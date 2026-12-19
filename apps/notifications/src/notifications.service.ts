import { Injectable } from '@nestjs/common';
import { Mailer } from '@nestjs/mail';

import { NotifyEmailDto } from './dtos/notify-email.dto';
import { EmailNotification } from './email/email.notification';

@Injectable()
export class NotificationsService {
  constructor(private readonly mailer: Mailer) {}

  async notifyEmail({ email, text }: NotifyEmailDto) {
    await this.mailer.send(EmailNotification, {
      to: email,
      data: { email, text },
    });
  }
}
