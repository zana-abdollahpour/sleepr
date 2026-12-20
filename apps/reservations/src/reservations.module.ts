import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ClientsModule, Transport } from '@nestjs/microservices';
import z from 'zod';

import { LoggerModule } from '@app/common/logger';
import { HealthModule } from '@app/common/health';
import { DatabaseModule } from '@app/common/database';
import { AUTH_SERVICE, PAYMENTS_SERVICE } from '@app/common/constants';
import {
  hostValidationSchema,
  portValidationSchema,
} from '@app/common/validation';

import { ReservationsService } from './reservations.service';
import { ReservationsController } from './reservations.controller';
import { ReservationsRepository } from './reservations.repository';
import {
  ReservationSchema,
  ReservationDocument,
} from './models/reservation.schema';

const configValidationSchema = z.object({
  HTTP_PORT: portValidationSchema,
  AUTH_HOST: hostValidationSchema,
  AUTH_PORT: portValidationSchema,
  PAYMENTS_HOST: hostValidationSchema,
  PAYMENTS_PORT: portValidationSchema,
  MONGODB_URI: z.string().trim().min(1),
});

@Module({
  imports: [
    HealthModule,
    LoggerModule,
    DatabaseModule,
    DatabaseModule.forFeature([
      { name: ReservationDocument.name, schema: ReservationSchema },
    ]),
    ConfigModule.forRoot({
      isGlobal: true,
      validationSchema: configValidationSchema,
    }),
    ClientsModule.registerAsync([
      {
        name: AUTH_SERVICE,
        imports: [ConfigModule],
        inject: [ConfigService],
        useFactory: (configService: ConfigService) => ({
          transport: Transport.TCP,
          options: {
            host: configService.get('AUTH_HOST'),
            port: configService.get('AUTH_PORT'),
          },
        }),
      },
      {
        name: PAYMENTS_SERVICE,
        imports: [ConfigModule],
        inject: [ConfigService],
        useFactory: (configService: ConfigService) => ({
          transport: Transport.TCP,
          options: {
            host: configService.get('PAYMENTS_HOST'),
            port: configService.get('PAYMENTS_PORT'),
          },
        }),
      },
    ]),
  ],
  controllers: [ReservationsController],
  providers: [ReservationsService, ReservationsRepository],
})
export class ReservationsModule {}
