import { StandardSchemaValidationPipe } from '@nestjs/common';
import { Transport } from '@nestjs/microservices';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { Logger } from 'nestjs-pino';

import { ReservationsModule } from './reservations.module';

async function bootstrap() {
  const app = await NestFactory.create(ReservationsModule);

  app.connectMicroservice({
    transport: Transport.TCP,
  });

  app.useGlobalPipes(new StandardSchemaValidationPipe());
  app.useLogger(app.get(Logger));

  await app.startAllMicroservices();
  await app.listen(app.get(ConfigService).get('HTTP_PORT')!);
}
void bootstrap();
