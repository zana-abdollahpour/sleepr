import { Injectable } from '@nestjs/common';
import { html, type Mailable } from '@nestjs/mail';

import { NotifyEmailDto } from '../dtos/notify-email.dto';

@Injectable()
export class EmailNotification implements Mailable<NotifyEmailDto> {
  render({ email, text }: NotifyEmailDto) {
    return {
      subject: 'Sleepr Notification',
      html: html`<p>
        This is a notification for <strong>${email}</strong>${text}
      </p>`,
    };
  }
}
