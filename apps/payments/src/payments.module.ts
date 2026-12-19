import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ClientsModule, Transport } from '@nestjs/microservices';
import z from 'zod';

import { NOTIFICATION_SERVICE } from '@app/common/constants';
import { LoggerModule } from '@app/common/logger';
import {
  hostValidationSchema,
  portValidationSchema,
} from '@app/common/validation';

import { PaymentsController } from './payments.controller';
import { StripePaymentsService } from './payments.service';

const configValidationSchema = z.object({
  TCP_PORT: portValidationSchema,
  NOTIFICATIONS_PORT: portValidationSchema,
  NOTIFICATIONS_HOST: hostValidationSchema,
  STRIPE_SECRET_KEY: z.string().trim().min(1),
});

@Module({
  imports: [
    LoggerModule,
    ConfigModule.forRoot({
      isGlobal: true,
      validationSchema: configValidationSchema,
    }),
    ClientsModule.registerAsync([
      {
        name: NOTIFICATION_SERVICE,
        imports: [ConfigModule],
        inject: [ConfigService],
        useFactory: (configService: ConfigService) => ({
          transport: Transport.TCP,
          options: {
            host: configService.get('NOTIFICATIONS_HOST'),
            port: configService.get('NOTIFICATIONS_PORT'),
          },
        }),
      },
    ]),
  ],
  controllers: [PaymentsController],
  providers: [StripePaymentsService],
})
export class PaymentsModule {}
