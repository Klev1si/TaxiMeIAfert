import { IsEmail, MaxLength } from 'class-validator';

export class SendEmailOtpDto {
  @IsEmail({}, { message: 'email must be a valid address' })
  @MaxLength(255)
  email: string;
}
