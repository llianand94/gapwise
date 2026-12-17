import {
  CanActivate,
  ExecutionContext,
  Injectable,
  Logger,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Reflector } from '@nestjs/core';
import { createHash, timingSafeEqual } from 'node:crypto';
import { IS_PUBLIC } from './public.decorator.js';

const digest = (value: string) => createHash('sha256').update(value).digest();

/**
 * Requires the shared secret in the `x-api-key` header, so only the web app can use the API.
 * Without API_KEY the check is off (local development).
 */
@Injectable()
export class ApiKeyGuard implements CanActivate {
  private readonly expected: Buffer | null;

  constructor(
    config: ConfigService,
    private readonly reflector: Reflector,
  ) {
    const key = config.get<string>('API_KEY');
    this.expected = key ? digest(key) : null;
    if (!this.expected) new Logger('Auth').warn('API_KEY is not set: the API is open to anyone');
  }

  canActivate(context: ExecutionContext): boolean {
    if (!this.expected) return true;
    if (this.reflector.getAllAndOverride<boolean>(IS_PUBLIC, [context.getHandler()])) return true;

    const request = context.switchToHttp().getRequest<{ headers: Record<string, unknown> }>();
    const given = request.headers['x-api-key'];
    // compare fixed-size digests, so neither the length nor the content leaks through timing
    if (typeof given === 'string' && timingSafeEqual(digest(given), this.expected)) return true;
    throw new UnauthorizedException('Missing or invalid API key');
  }
}
