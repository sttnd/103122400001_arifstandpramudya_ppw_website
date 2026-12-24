import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { createRequire } from 'node:module';
import type { RequestHandler } from 'express';
import type { HelmetOptions } from 'helmet';
import { AppModule } from './app.module.js';
import { HttpExceptionFilter } from './common/filters/http-exception.filter.js';

const helmet = createRequire(import.meta.url)('helmet') as (
  options?: Readonly<HelmetOptions>,
) => RequestHandler;

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.use(helmet());
  const configuredOrigins = process.env.FRONTEND_URL?.split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);
  const frontendOrigins = configuredOrigins?.length
    ? configuredOrigins
    : ['http://localhost:5173'];
  app.enableCors({ origin: frontendOrigins });
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
  app.useGlobalFilters(new HttpExceptionFilter());

  const port = Number(process.env.PORT ?? 3001);
  if (!Number.isInteger(port) || port < 1 || port > 65_535) {
    throw new Error('PORT harus berupa angka antara 1 dan 65535');
  }

  await app.listen(port, '0.0.0.0');
}
bootstrap();