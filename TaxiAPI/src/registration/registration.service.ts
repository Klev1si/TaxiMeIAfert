import {
  BadRequestException,
  ConflictException,
  Injectable,
  Logger,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import {
  User,
  Client,
  Driver,
  Company,
  LoginMethod,
} from '../entities/index.js';
import { RequestMeta } from '../common/decorators/request-meta.decorator.js';
import { UserRole } from '../common/enums/index.js';
import { AuthService } from '../auth/auth.service.js';
import { AuthTokensDto } from '../auth/dto/auth-tokens.dto.js';
import { PhoneVerificationService } from '../phone-verification/phone-verification.service.js';
import { EmailVerificationService } from '../email-verification/email-verification.service.js';
import { AdminNotificationsService } from '../notifications/admin-notifications.service.js';
import { RegisterClientDto } from './dto/register-client.dto.js';
import { RegisterDriverDto } from './dto/register-driver.dto.js';
import { RegisterCompanyDto } from './dto/register-company.dto.js';

const PENDING_MESSAGE =
  'Registration successful. Your account is pending admin approval. ' +
  'You will be notified once it is reviewed.';

@Injectable()
export class RegistrationService {
  private readonly logger = new Logger(RegistrationService.name);

  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
    @InjectRepository(Client)
    private readonly clientRepo: Repository<Client>,
    @InjectRepository(Driver)
    private readonly driverRepo: Repository<Driver>,
    @InjectRepository(Company)
    private readonly companyRepo: Repository<Company>,
    private readonly phoneVerification: PhoneVerificationService,
    private readonly emailVerification: EmailVerificationService,
    private readonly authService: AuthService,
    private readonly adminNotifications: AdminNotificationsService,
    private readonly dataSource: DataSource,
  ) {}

  // ── Client registration ───────────────────────────────────────────────────
  // Client is auto-approved → returns JWT tokens immediately
  async registerClient(
    dto: RegisterClientDto,
    meta?: RequestMeta,
  ): Promise<AuthTokensDto> {
    const { phone, email } = await this.assertVerifiedAndAvailable(
      dto.phone,
      dto.email,
    );

    const passwordHash = await this.authService.hashPassword(dto.password);

    const user = await this.dataSource.transaction(async (em) => {
      const newUser = em.create(User, {
        phone,
        email,
        passwordHash,
        role: UserRole.CLIENT,
        isPhoneVerified: phone !== null,
        isActive: true,
      });
      await em.save(newUser);

      const client = em.create(Client, {
        userId: newUser.id,
        firstName: dto.firstName,
        lastName: dto.lastName,
      });
      await em.save(client);

      return newUser;
    });

    await this.clearVerification(phone, email);
    this.logger.log(`Client registered: ${phone ?? email} (id: ${user.id})`);

    void this.adminNotifications.notifyUserRegistered({
      userId: user.id,
      firstName: dto.firstName,
      lastName: dto.lastName,
      phone: user.phone,
      email: user.email,
      role: UserRole.CLIENT,
    });

    return this.authService.issueTokens(user, {
      method: LoginMethod.REGISTER,
      meta,
    });
  }

  // ── Driver registration ───────────────────────────────────────────────────
  // Driver requires admin approval → returns pending message
  async registerDriver(dto: RegisterDriverDto): Promise<{ message: string }> {
    const { phone, email } = await this.assertVerifiedAndAvailable(
      dto.phone,
      dto.email,
    );

    const passwordHash = await this.authService.hashPassword(dto.password);

    const newUser = await this.dataSource.transaction(async (em) => {
      const user = em.create(User, {
        phone,
        email,
        passwordHash,
        role: UserRole.DRIVER,
        isPhoneVerified: phone !== null,
        isActive: true,
      });
      await em.save(user);

      const driver = em.create(Driver, {
        userId: user.id,
        firstName: dto.firstName,
        lastName: dto.lastName,
        licenseNumber: dto.licenseNumber,
        vehicleMake: dto.vehicleMake,
        vehicleModel: dto.vehicleModel,
        vehicleYear: dto.vehicleYear,
        vehiclePlate: dto.vehiclePlate,
        vehicleColor: dto.vehicleColor ?? null,
        vehicleType: dto.vehicleType ?? null,
        isApproved: false,
        isOnline: false,
      });
      await em.save(driver);

      return user;
    });

    await this.clearVerification(phone, email);
    this.logger.log(`Driver registered (pending approval): ${phone ?? email}`);

    void this.adminNotifications.notifyUserRegistered({
      userId: newUser.id,
      firstName: dto.firstName,
      lastName: dto.lastName,
      phone: newUser.phone,
      email: newUser.email,
      role: UserRole.DRIVER,
    });

    return { message: PENDING_MESSAGE };
  }

  // ── Company registration ──────────────────────────────────────────────────
  // Company requires admin approval → returns pending message
  async registerCompany(dto: RegisterCompanyDto): Promise<{ message: string }> {
    const { phone, email } = await this.assertVerifiedAndAvailable(
      dto.phone,
      dto.email,
    );

    const passwordHash = await this.authService.hashPassword(dto.password);

    const newUser = await this.dataSource.transaction(async (em) => {
      const user = em.create(User, {
        phone,
        email,
        passwordHash,
        role: UserRole.COMPANY,
        isPhoneVerified: phone !== null,
        isActive: true,
      });
      await em.save(user);

      const company = em.create(Company, {
        userId: user.id,
        name: dto.companyName,
        address: dto.address ?? null,
        city: dto.city ?? null,
        isApproved: false,
      });
      await em.save(company);

      return user;
    });

    await this.clearVerification(phone, email);
    this.logger.log(`Company registered (pending approval): ${phone ?? email}`);

    // Companies register with a company name rather than first/last name —
    // reuse the name fields so the notification reads naturally.
    void this.adminNotifications.notifyUserRegistered({
      userId: newUser.id,
      firstName: dto.companyName,
      lastName: '',
      phone: newUser.phone,
      email: newUser.email,
      role: UserRole.COMPANY,
    });

    return { message: PENDING_MESSAGE };
  }

  // ── Helpers ───────────────────────────────────────────────────────────────
  /**
   * A new account must prove ownership of at least one contact channel:
   *   - phone given  → it must have been verified by SMS OTP
   *   - no phone     → the email must have been verified by email OTP
   * Then checks phone + email are not already taken. Returns normalised values.
   */
  private async assertVerifiedAndAvailable(
    rawPhone: string | undefined,
    rawEmail: string,
  ): Promise<{ phone: string | null; email: string }> {
    const phone = rawPhone?.trim() || null;
    const email = this.normaliseEmail(rawEmail);

    if (phone) {
      if (!(await this.phoneVerification.isPhoneVerified(phone))) {
        throw new BadRequestException(
          'Phone number has not been verified — call POST /auth/send-otp then POST /auth/verify-otp first',
        );
      }
    } else if (!(await this.emailVerification.isEmailVerified(email))) {
      throw new BadRequestException(
        'Email has not been verified — call POST /auth/send-email-otp then POST /auth/verify-email-otp first',
      );
    }

    await this.assertPhoneAndEmailAvailable(phone, email);
    return { phone, email };
  }

  private async clearVerification(
    phone: string | null,
    email: string,
  ): Promise<void> {
    if (phone) await this.phoneVerification.clearVerifiedFlag(phone);
    await this.emailVerification.clearVerifiedFlag(email);
  }

  /** Lowercase + trim so 'Foo@Bar.com' and ' foo@bar.com ' are treated the same.
   *  Returns a clear error instead of crashing if the field is missing — happens
   *  when an old mobile build (pre-v1.38) submits a registration without email. */
  private normaliseEmail(email: string | null | undefined): string {
    if (!email) {
      throw new BadRequestException(
        'Email is required. Please update the app to the latest version and try again.',
      );
    }
    return email.trim().toLowerCase();
  }

  /**
   * Single DB round-trip uniqueness check for phone + email. Throws a
   * specific ConflictException pointing at the field that was taken.
   */
  private async assertPhoneAndEmailAvailable(
    phone: string | null,
    email: string,
  ): Promise<void> {
    const existing = await this.userRepo.findOne({
      where: phone ? [{ phone }, { email }] : [{ email }],
      select: ['id', 'phone', 'email'],
    });
    if (existing) {
      throw new ConflictException(
        phone && existing.phone === phone
          ? 'An account with this phone number already exists'
          : 'An account with this email already exists',
      );
    }
  }
}
