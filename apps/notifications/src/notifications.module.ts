import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import z from 'zod';

import { portValidationSchema } from '@app/common/validation';
import { LoggerModule } from '@app/common/logger';

import { NotificationsController } from './notifications.controller';
import { NotificationsService } from './notifications.service';

const configValidationSchema = z.object({
  TCP_PORT: portValidationSchema,
});

@Module({
  imports: [
    LoggerModule,
    ConfigModule.forRoot({
      isGlobal: true,
      validationSchema: configValidationSchema,
    }),
  ],
  controllers: [NotificationsController],
  providers: [NotificationsService],
})
export class NotificationsModule {}
