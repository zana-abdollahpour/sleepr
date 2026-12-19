import {
  Controller,
  StandardSchemaValidationPipe,
  UsePipes,
} from '@nestjs/common';
import { EventPattern, Payload, RpcException } from '@nestjs/microservices';

import {
  NotifyEmailDtoSchema,
  type NotifyEmailDto,
} from './dtos/notify-email.dto';
import { NotificationsService } from './notifications.service';

@Controller()
export class NotificationsController {
  constructor(private readonly notificationsService: NotificationsService) {}

  @EventPattern('notify_email')
  @UsePipes(
    new StandardSchemaValidationPipe({
      exceptionFactory: (issues) => new RpcException(issues),
    }),
  )
  async notifyEmail(
    @Payload({ schema: NotifyEmailDtoSchema }) data: NotifyEmailDto,
  ) {
    await this.notificationsService.notifyEmail(data);
  }
}
