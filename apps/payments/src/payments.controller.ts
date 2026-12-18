import {
  Controller,
  StandardSchemaValidationPipe,
  UsePipes,
} from '@nestjs/common';
import { StripePaymentsService } from './payments.service';
import { MessagePattern, Payload } from '@nestjs/microservices';
import type { CreateChargeDto } from '@app/common/dtos/create-charge.dto';

@Controller()
export class PaymentsController {
  constructor(private readonly paymentsService: StripePaymentsService) {}

  @MessagePattern('create_charge')
  @UsePipes(new StandardSchemaValidationPipe())
  async createCharge(@Payload() data: CreateChargeDto) {
    return await this.paymentsService.createCharge(data);
  }
}
