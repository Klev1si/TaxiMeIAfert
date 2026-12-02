import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';

export class RegisterCompanyDto {
  /**
   * E.164 phone — optional. When given it must be pre-verified via
   * /auth/send-otp + /auth/verify-otp. When omitted, the email must be
   * pre-verified via /auth/send-email-otp + /auth/verify-email-otp and the
   * phone can be attached later (POST /auth/attach-phone).
   */
  @IsOptional()
  @IsString()
  @Matches(/^\+[1-9]\d{6,14}$/, {
    message: 'phone must be in E.164 format (e.g. +37491123456)',
  })
  phone?: string;

  /** Email — required for password reset and admin notifications. */
  @IsEmail({}, { message: 'email must be a valid address' })
  @MaxLength(255)
  email: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(6)
  @MaxLength(64)
  password: string;

  /** Legal / trading name of the taxi company */
  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  companyName: string;

  @IsString()
  @IsOptional()
  @MaxLength(300)
  address?: string;

  @IsString()
  @IsOptional()
  @MaxLength(100)
  city?: string;
}
