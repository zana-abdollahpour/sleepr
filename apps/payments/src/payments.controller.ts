import {
  Controller,
  StandardSchemaValidationPipe,
  UsePipes,
} from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';

import { StripePaymentsService } from './payments.service';
import type { PaymentsCreateChargeDto } from './dtos/payments-create-charge.dto';

@Controller()
export class PaymentsController {
  constructor(private readonly paymentsService: StripePaymentsService) {}

  @MessagePattern('create_charge')
  @UsePipes(new StandardSchemaValidationPipe())
  async createCharge(@Payload() data: PaymentsCreateChargeDto) {
    return await this.paymentsService.createCharge(data);
  }
}
