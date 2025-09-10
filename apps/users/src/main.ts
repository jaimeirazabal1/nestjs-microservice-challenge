import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { UsersModule } from './users.module';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(UsersModule, {
    transport: Transport.TCP,
    options: { host: '127.0.0.1', port: 4001 },
  });
  await app.listen();
  // eslint-disable-next-line no-console
  console.log('Users microservice TCP listening on 4001');
}

bootstrap();


