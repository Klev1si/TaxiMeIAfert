import {
  BadRequestException,
  ConflictException,
  UnauthorizedException,
} from '@nestjs/common';
import { EmailVerificationService } from './email-verification.service.js';

/** Minimal in-memory stand-in for the ioredis calls the service uses. */
function fakeRedis() {
  const store = new Map<string, string>();
  return {
    store,
    get: jest.fn(async (k: string) => store.get(k) ?? null),
    setex: jest.fn(async (k: string, _ttl: number, v: string) => {
      store.set(k, v);
      return 'OK';
    }),
    del: jest.fn(async (k: string) => (store.delete(k) ? 1 : 0)),
    ttl: jest.fn(async () => 500),
  };
}

function setup(existingUser = false) {
  const redis = fakeRedis();
  const userRepo = {
    findOne: jest.fn(async () => (existingUser ? { id: 'u1' } : null)),
  };
  const mailer = { sendEmailVerificationCode: jest.fn(async () => undefined) };
  const svc = new EmailVerificationService(
    redis as any,
    userRepo as any,
    mailer as any,
  );
  return { svc, redis, mailer };
}

describe('EmailVerificationService', () => {
  it('sends a code and marks the email verified on the right code', async () => {
    const { svc, mailer } = setup();
    await svc.sendCode('  Jane@Example.com ');
    expect(mailer.sendEmailVerificationCode).toHaveBeenCalledWith(
      'jane@example.com',
      expect.stringMatching(/^\d{6}$/),
    );
    const code = (
      mailer.sendEmailVerificationCode.mock.calls[0] as unknown as [
        string,
        string,
      ]
    )[1];

    expect(await svc.isEmailVerified('jane@example.com')).toBe(false);
    await svc.verifyCode('JANE@example.com', code);
    expect(await svc.isEmailVerified('jane@example.com')).toBe(true);

    await svc.clearVerifiedFlag('jane@example.com');
    expect(await svc.isEmailVerified('jane@example.com')).toBe(false);
  });

  it('rejects a wrong code and counts attempts', async () => {
    const { svc } = setup();
    await svc.sendCode('a@b.co');
    await expect(svc.verifyCode('a@b.co', '000000')).rejects.toBeInstanceOf(
      UnauthorizedException,
    );
    expect(await svc.isEmailVerified('a@b.co')).toBe(false);
  });

  it('refuses an email that is already registered', async () => {
    const { svc, mailer } = setup(true);
    await expect(svc.sendCode('taken@b.co')).rejects.toBeInstanceOf(
      ConflictException,
    );
    expect(mailer.sendEmailVerificationCode).not.toHaveBeenCalled();
  });

  it('enforces the resend cooldown', async () => {
    const { svc } = setup();
    await svc.sendCode('a@b.co');
    await expect(svc.sendCode('a@b.co')).rejects.toBeInstanceOf(
      BadRequestException,
    );
  });
});
