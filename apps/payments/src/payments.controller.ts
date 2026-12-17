import { Controller, Get } from '@nestjs/common';
import { StripePaymentsService } from './payments.service';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { CreateChargeDto } from './dtos/create-charge.dto';

@Controller()
export class PaymentsController {
  constructor(private readonly paymentsService: StripePaymentsService) {}

  @MessagePattern('create_charge')
  async createCharge(@Payload() data: CreateChargeDto) {
    return await this.paymentsService.createCharge(data);
  }
}
