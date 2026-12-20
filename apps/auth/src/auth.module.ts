import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import z from 'zod';

import { LoggerModule } from '@app/common/logger';
import { HealthModule } from '@app/common/health';

import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { UsersModule } from './users/users.module';
import { LocalStrategy } from './strategies/local.strategy';
import { JwtStrategy } from './strategies/jwt.strategy';
import { portValidationSchema } from '@app/common/validation';

const configValidationSchema = z.object({
  HTTP_PORT: portValidationSchema,
  TCP_PORT: portValidationSchema,
  MONGODB_URI: z.string().trim().min(1),
  JWT_SECRET: z.string().trim().min(1),
  JWT_EXPIRATION: z.string().trim().min(1),
});

@Module({
  imports: [
    HealthModule,
    LoggerModule,
    UsersModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        secret: configService.get<string>('JWT_SECRET'),
        signOptions: {
          expiresIn: `${configService.get(`JWT_EXPIRATION`)}`,
        },
      }),
    }),
    ConfigModule.forRoot({
      isGlobal: true,
      validationSchema: configValidationSchema,
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, LocalStrategy, JwtStrategy],
})
export class AuthModule {}
