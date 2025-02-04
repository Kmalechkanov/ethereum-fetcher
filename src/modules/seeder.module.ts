import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import configuration from 'src/config/configuration';
import { Transaction } from 'src/entities/transaction.entity';
import { UserTransaction } from 'src/entities/user-transaction.entity';
import { User } from 'src/entities/user.entity';
import { UserSeeder } from 'src/seeders/user.seeder';
import { UserModule } from './user.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      load: [configuration],
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        url: configService.get<string>('DB_CONNECTION_URL'),
        entities: [User, Transaction, UserTransaction],
      }),
    }),
    UserModule,
  ],
  providers: [
    UserSeeder,
  ],
  exports: [
    UserSeeder,
  ]
})
export class SeederModule { }