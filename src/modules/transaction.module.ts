import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Transaction } from 'src/entities/transaction.entity';
import { UserTransaction } from 'src/entities/user-transaction.entity';
import { User } from 'src/entities/user.entity';
import { TransactionService } from 'src/services/transaction.service';

@Module({
  imports: [TypeOrmModule.forFeature([Transaction, User, UserTransaction])],
  providers: [
    TransactionService,
  ],
  exports: [
    TransactionService,
  ]
})
export class TransactionModule {}