import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { FileMailTransport, MailModule, SmtpTransport } from '@nestjs/mail';
import z from 'zod';

import { portValidationSchema } from '@app/common/validation';
import { LoggerModule } from '@app/common/logger';

import { NotificationsController } from './notifications.controller';
import { NotificationsService } from './notifications.service';
import { EmailNotification } from './email/email.notification';
import { getAccessToken } from './email/utils.gmail';

const configValidationSchema = z.object({
  TCP_PORT: portValidationSchema,
  GOOGLE_OAUTH_CLIENT_ID: z.string().min(1),
  GOOGLE_OAUTH_CLIENT_SECRET: z.string().min(1),
  GOOGLE_OAUTH_REFRESH_TOKEN: z.string().min(1),
  SMTP_USER: z.string().min(1),
});

@Module({
  imports: [
    LoggerModule,
    ConfigModule.forRoot({
      isGlobal: true,
      validationSchema: configValidationSchema,
    }),
    MailModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        from: config.get('SMTP_USER'),
        transport: new SmtpTransport({
          host: 'smtp.gmail.com',
          port: 587,
          secure: false, // 587 uses STARTTLS
          authMethod: 'XOAUTH2',
          auth: {
            user: config.get('SMTP_USER')!,
            accessToken: () => getAccessToken(config),
          },
        }),
      }),
    }),
  ],
  controllers: [NotificationsController],
  providers: [NotificationsService, EmailNotification],
})
export class NotificationsModule {}
