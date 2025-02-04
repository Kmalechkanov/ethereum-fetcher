import { ConfigService } from '@nestjs/config/dist';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './modules/app.module';
import { SeederModule } from './modules/seeder.module';
import { UserSeeder } from './seeders/user.seeder';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix("lime");

  const configService = app.get(ConfigService);
  const port = configService.get<number>('API_PORT');

  await app.listen(port!);
  console.log(`Application is running on: http://localhost:${port}`);

  const seedingEnabled = configService.get<string>('SEEDING_ENABLED');
  if (seedingEnabled === "true") {
    console.log('Running database seeding...');
    const seedApp = await NestFactory.create(SeederModule, { logger: ['error'] });

    const seeder = seedApp.get(UserSeeder);
    await seeder.seed();
    console.log('Database seeding completed.');
    seedApp.close();
  }
}
bootstrap();
