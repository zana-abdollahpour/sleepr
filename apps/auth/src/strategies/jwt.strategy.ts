import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';
import { Request } from 'express';

import { UsersService } from '../users/users.service';
import { TokenPayload } from '../interfaces/token-payload.interface';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    configService: ConfigService,
    private readonly usersService: UsersService,
  ) {
    super({
      secretOrKey: configService.getOrThrow<string>('JWT_SECRET'),
      jwtFromRequest: ExtractJwt.fromExtractors([
        <TRequest extends Request & { Authentication?: string }>(
          req: TRequest,
        ) =>
          req?.cookies?.Authentication ||
          req?.Authentication ||
          req?.headers.authentication,
      ]),
    });
  }

  async validate({ userId }: TokenPayload) {
    try {
      return await this.usersService.getUser({ _id: userId });
    } catch (err) {
      throw new UnauthorizedException(err);
    }
  }
}
