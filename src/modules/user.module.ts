import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Transaction } from 'src/entities/transaction.entity';
import { UserTransaction } from 'src/entities/user-transaction.entity';
import { User } from 'src/entities/user.entity';
import { UserService } from 'src/services/user.service';
import { EncryptionModule } from './encryption.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([User, Transaction, UserTransaction]),
    EncryptionModule,
  ],
  providers: [
    UserService,
  ],
  exports: [
    UserService,
  ]
})
export class UserModule { }