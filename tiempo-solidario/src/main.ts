
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import cors from 'cors';
import * as bodyParser from 'body-parser';

async function bootstrap() {
  console.log('🚀 VERSION HOSTINGER');

  const app = await NestFactory.create(AppModule);

  app.use(
    cors({
      origin: [
        'http://localhost:5173',
        'https://tiemposolidario.dianaciganda.com.ar',
      ],
      methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
      credentials: true,
    }),
  );

  console.log('✅ CORS CONFIGURADO PARA HOSTINGER');

  app.use(bodyParser.json({ limit: '50mb' }));

  app.use(
    bodyParser.urlencoded({
      limit: '50mb',
      extended: true,
    }),
  );

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
    }),
  );

  await app.listen(process.env.PORT || 3000);
}

bootstrap();
