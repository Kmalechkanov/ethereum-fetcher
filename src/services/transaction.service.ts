import { Injectable } from '@nestjs/common';
import { Transaction } from 'src/entities/transaction.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TransactionModel } from 'src/models/transaction.model';

@Injectable()
export class TransactionService {
  constructor(
    @InjectRepository(Transaction) private readonly transactionRepository: Repository<Transaction>,
  ) {

  }

  create(transactionModel: TransactionModel): Promise<Transaction> {
    const transaction = new Transaction();
    transaction.hash = transactionModel.transactionHash;
    transaction.status = transactionModel.transactionStatus;
    transaction.blockHash = transactionModel.blockHash;
    transaction.blockNumber = transactionModel.blockNumber;
    transaction.from = transactionModel.from;
    transaction.to = transactionModel.to;
    transaction.input = transactionModel.input;
    transaction.contractAddress = transactionModel.contractAddress;
    transaction.logsCount = transactionModel.logsCount;
    transaction.value = transactionModel.value;

    return this.transactionRepository.save(transaction);
  }

  findByHash(hash: string): Promise<Transaction | null> {
    return this.transactionRepository.findOneBy({ hash });
  }

  getAll(): Promise<Transaction[]> {
    return this.transactionRepository.find();
  }
}
