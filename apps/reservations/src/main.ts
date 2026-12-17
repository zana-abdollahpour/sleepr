import { StandardSchemaValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { Logger } from 'nestjs-pino';

import { ReservationsModule } from './reservations.module';

async function bootstrap() {
  const app = await NestFactory.create(ReservationsModule);
  app.useGlobalPipes(new StandardSchemaValidationPipe({}));
  app.useLogger(app.get(Logger));
  await app.listen(app.get(ConfigService).get('PORT') ?? 3000);
}
void bootstrap();
