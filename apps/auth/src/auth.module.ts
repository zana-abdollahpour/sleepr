import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import z from 'zod';

import { LoggerModule } from '@app/common';

import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { UsersModule } from './users/users.module';

const configValidationSchema = z.object({
  JWT_SECRET: z.string().trim().min(1),
  JWT_EXPIRATION: z.string().trim().min(1),
});

@Module({
  imports: [
    LoggerModule,
    UsersModule,
    ConfigModule.forRoot({
      isGlobal: true,
      validationSchema: configValidationSchema,
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService],
})
export class AuthModule {}
