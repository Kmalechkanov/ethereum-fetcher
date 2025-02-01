import { ConfigService } from '@nestjs/config/dist';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './modules/app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix("lime");

  const configService = app.get(ConfigService);
  const port = configService.get<number>('API_PORT');

  await app.listen(port!);
  console.log(`Application is running on: http://localhost:${port}`);
}
bootstrap();
