import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Post,
  UseGuards,
} from '@nestjs/common';
import { Throttle, ThrottlerGuard } from '@nestjs/throttler';
import { EmailVerificationService } from './email-verification.service.js';
import { SendEmailOtpDto } from './dto/send-email-otp.dto.js';
import { VerifyEmailOtpDto } from './dto/verify-email-otp.dto.js';

@Controller('auth')
@UseGuards(ThrottlerGuard)
export class EmailVerificationController {
  constructor(private readonly emailVerification: EmailVerificationService) {}

  // POST /auth/send-email-otp — max 3 emails per minute per IP
  @Post('send-email-otp')
  @HttpCode(HttpStatus.NO_CONTENT)
  @Throttle({ otp: { limit: 3, ttl: 60_000 } })
  sendEmailOtp(@Body() dto: SendEmailOtpDto): Promise<void> {
    return this.emailVerification.sendCode(dto.email);
  }

  // POST /auth/verify-email-otp — max 10 attempts per minute per IP
  @Post('verify-email-otp')
  @HttpCode(HttpStatus.NO_CONTENT)
  @Throttle({ strict: { limit: 10, ttl: 60_000 } })
  verifyEmailOtp(@Body() dto: VerifyEmailOtpDto): Promise<void> {
    return this.emailVerification.verifyCode(dto.email, dto.code);
  }
}
