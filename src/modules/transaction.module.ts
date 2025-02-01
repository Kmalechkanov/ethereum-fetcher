import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Transaction } from 'src/entities/transaction.entity';
import { TransactionService } from 'src/services/transaction.service';

@Module({
  imports: [TypeOrmModule.forFeature([Transaction])],
  providers: [
    TransactionService,
  ],
  exports: [
    TransactionService,
  ]
})
export class TransactionModule {}