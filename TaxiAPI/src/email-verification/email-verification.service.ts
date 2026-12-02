/**
 * EmailVerificationService — proves ownership of an email address before
 * sign-up, the email counterpart of PhoneVerificationService.
 *
 * Flow: POST /auth/send-email-otp → 6-digit code by email (Redis, 10 min TTL)
 *       POST /auth/verify-email-otp → sets a 15-min "verified" flag that
 *       RegistrationService checks when the account is created without a phone.
 */
import {
  BadRequestException,
  ConflictException,
  Inject,
  Injectable,
  Logger,
  ServiceUnavailableException,
  UnauthorizedException,
} from '@nestjs/common';
import { randomInt } from 'node:crypto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import type Redis from 'ioredis';
import { REDIS_CLIENT } from '../redis/redis.module.js';
import { User } from '../entities/index.js';
import { MailerService } from '../mailer/mailer.service.js';

interface EmailOtpRecord {
  code: string;
  attempts: number;
  issuedAtMs: number;
}

@Injectable()
export class EmailVerificationService {
  private readonly logger = new Logger(EmailVerificationService.name);

  private readonly OTP_TTL_SECONDS = 600; // 10 min
  private readonly MAX_ATTEMPTS = 5;
  private readonly RESEND_COOLDOWN_SECONDS = 60;
  private readonly VERIFIED_TTL_SECONDS = 900; // 15 min registration window

  constructor(
    @Inject(REDIS_CLIENT) private readonly redis: Redis,
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
    private readonly mailer: MailerService,
  ) {}

  static normalise(email: string): string {
    return email.trim().toLowerCase();
  }

  async sendCode(rawEmail: string): Promise<void> {
    const email = EmailVerificationService.normalise(rawEmail);

    // Registration would fail later anyway — tell the user now, before they
    // wait for an email. (Registration endpoints already reveal this.)
    const existing = await this.userRepo.findOne({
      where: { email },
      select: ['id'],
    });
    if (existing) {
      throw new ConflictException('An account with this email already exists');
    }

    const raw = await this.redis.get(this.otpKey(email));
    if (raw) {
      const prev = JSON.parse(raw) as EmailOtpRecord;
      const elapsed = Math.floor((Date.now() - prev.issuedAtMs) / 1000);
      if (elapsed < this.RESEND_COOLDOWN_SECONDS) {
        throw new BadRequestException(
          `Please wait ${this.RESEND_COOLDOWN_SECONDS - elapsed} second(s) before requesting a new code`,
        );
      }
    }

    const code = randomInt(100000, 1000000).toString();
    const record: EmailOtpRecord = {
      code,
      attempts: 0,
      issuedAtMs: Date.now(),
    };
    await this.redis.setex(
      this.otpKey(email),
      this.OTP_TTL_SECONDS,
      JSON.stringify(record),
    );

    try {
      await this.mailer.sendEmailVerificationCode(email, code);
    } catch (err: unknown) {
      await this.redis.del(this.otpKey(email));
      const msg = err instanceof Error ? err.message : String(err);
      this.logger.warn(`Email verification send failed for ${email}: ${msg}`);
      throw new ServiceUnavailableException(
        'Could not send the verification email. Please try again.',
      );
    }
    this.logger.log(`Email verification code sent to ${email}`);
  }

  async verifyCode(rawEmail: string, code: string): Promise<void> {
    const email = EmailVerificationService.normalise(rawEmail);
    const key = this.otpKey(email);
    const raw = await this.redis.get(key);
    if (!raw) {
      throw new BadRequestException(
        'Verification code not found or has expired — request a new one',
      );
    }
    const record = JSON.parse(raw) as EmailOtpRecord;

    if (record.attempts >= this.MAX_ATTEMPTS) {
      await this.redis.del(key);
      throw new BadRequestException(
        'Too many failed attempts — request a new code',
      );
    }

    if (record.code !== code) {
      record.attempts++;
      const ttl = await this.redis.ttl(key);
      await this.redis.setex(key, ttl > 0 ? ttl : 1, JSON.stringify(record));
      throw new UnauthorizedException(
        `Invalid code — ${this.MAX_ATTEMPTS - record.attempts} attempt(s) remaining`,
      );
    }

    await this.redis.del(key);
    await this.redis.setex(
      this.verifiedKey(email),
      this.VERIFIED_TTL_SECONDS,
      '1',
    );
    this.logger.log(`Email verified: ${email}`);
  }

  async isEmailVerified(rawEmail: string): Promise<boolean> {
    const email = EmailVerificationService.normalise(rawEmail);
    return (await this.redis.get(this.verifiedKey(email))) === '1';
  }

  async clearVerifiedFlag(rawEmail: string): Promise<void> {
    await this.redis.del(
      this.verifiedKey(EmailVerificationService.normalise(rawEmail)),
    );
  }

  private otpKey(email: string): string {
    return `email_otp:${email}`;
  }

  private verifiedKey(email: string): string {
    return `email_verified:${email}`;
  }
}
