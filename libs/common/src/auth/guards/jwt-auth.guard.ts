import { ClientProxy } from '@nestjs/microservices';
import { Reflector } from '@nestjs/core';
import { Observable, catchError, map, of, tap } from 'rxjs';
import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Inject,
  Injectable,
  Logger,
} from '@nestjs/common';

import { AUTH_SERVICE } from '@app/common/constants';
import { UserDto } from '@app/common/dtos';
import { ALLOWED_ROLES } from '@app/common/decorators';
import { Role } from '@app/common/models';

/**
 * your microservice needs to parse cookies beforehand, most probably via cookie-parser
 */
@Injectable()
export class JwtAuthGuard implements CanActivate {
  private readonly logger = new Logger();

  constructor(
    @Inject(AUTH_SERVICE) private readonly authClient: ClientProxy,
    private readonly reflector: Reflector,
  ) {}

  canActivate(context: ExecutionContext): boolean | Observable<boolean> {
    const httpRequest = context.switchToHttp().getRequest();
    const jwt =
      httpRequest.cookies?.Authentication ||
      httpRequest.headers?.authentication;

    if (!jwt) {
      return false;
    }

    const roles = this.reflector.get<Role[]>(
      ALLOWED_ROLES,
      context.getHandler(),
    );

    return this.authClient
      .send<UserDto>('authenticate', {
        Authentication: jwt,
      })
      .pipe(
        tap((res) => {
          if (roles?.length) {
            for (const role of roles) {
              if (!res.roles?.includes(role)) {
                this.logger.error('user does not have the required roles');
                throw new ForbiddenException();
              }
            }
          }
          context.switchToHttp().getRequest().user = res;
        }),
        map(() => true),
        catchError((err) => {
          this.logger.error(err);
          return of(false);
        }),
      );
  }
}
