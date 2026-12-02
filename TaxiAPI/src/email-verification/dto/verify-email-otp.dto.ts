import {
  IsEmail,
  IsNotEmpty,
  IsString,
  Length,
  Matches,
  MaxLength,
} from 'class-validator';

export class VerifyEmailOtpDto {
  @IsEmail({}, { message: 'email must be a valid address' })
  @MaxLength(255)
  email: string;

  /** 6-digit numeric code */
  @IsString()
  @IsNotEmpty()
  @Length(6, 6, { message: 'code must be exactly 6 digits' })
  @Matches(/^\d{6}$/, { message: 'code must contain only digits' })
  code: string;
}
