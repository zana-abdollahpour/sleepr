import { NestFactory } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';

import { AuthModule } from './auth.module';

async function bootstrap() {
  const app = await NestFactory.create(AuthModule);
  await app.listen(app.get(ConfigService).get('PORT') ?? 3001);
}
void bootstrap();
