import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import z from 'zod';

import { LoggerModule } from '@app/common/logger';
import { portValidationSchema } from '@app/common/validation';

import { PaymentsController } from './payments.controller';
import { PaymentsService } from './payments.service';

const configValidationSchema = z.object({
  TCP_PORT: portValidationSchema,
  MONGODB_URI: z.string().trim().min(1),
});

@Module({
  imports: [
    LoggerModule,
    ConfigModule.forRoot({
      isGlobal: true,
      validationSchema: configValidationSchema,
    }),
  ],
  controllers: [PaymentsController],
  providers: [PaymentsService],
})
export class PaymentsModule {}
