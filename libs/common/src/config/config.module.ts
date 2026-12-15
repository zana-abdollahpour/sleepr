import { Module } from '@nestjs/common';
import { ConfigModule as NestConfigModule } from '@nestjs/config';
import z from 'zod';

@Module({
  imports: [
    NestConfigModule.forRoot({
      isGlobal: true,
      validationSchema: z.object({ MONGODB_URI: z.string().trim().min(1) }),
    }),
  ],
})
export class ConfigModule {}
