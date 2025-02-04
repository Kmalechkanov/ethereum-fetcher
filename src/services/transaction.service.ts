import { Injectable } from '@nestjs/common';
import { Transaction } from 'src/entities/transaction.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TransactionModel } from 'src/models/transaction.model';
import { UserTransaction } from 'src/entities/user-transaction.entity';
import { User } from 'src/entities/user.entity';

@Injectable()
export class TransactionService {
  constructor(
    @InjectRepository(Transaction) private readonly transactionRepository: Repository<Transaction>,
    @InjectRepository(UserTransaction) private readonly userTransactionRepository: Repository<UserTransaction>,
    @InjectRepository(User) private readonly userRepository: Repository<User>,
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

  createBulk(transactionModel: TransactionModel[]): Promise<Transaction[]> {
    return Promise.all(transactionModel.map(async (transaction) => {
      return this.create(transaction);
    }));
  }

  findByHash(hash: string): Promise<Transaction | null> {
    return this.transactionRepository.findOneBy({ hash });
  }

  getAll(): Promise<Transaction[]> {
    return this.transactionRepository.find();
  }

  async getTransactionsWithStatus(hashes: string[]): Promise<{ stored: Array<Transaction>, notStored: Array<string> }> {
    const result = {
      stored: new Array<Transaction>(),
      notStored: new Array<string>(),
    }

    await Promise.all(hashes.map(async (hash) => {
      const transaction = await this.findByHash(hash);
      if (!transaction) {
        result.notStored.push(hash);
        return;
      }

      result.stored.push(transaction);
    }));

    return result;
  }

  getFromIds(userId: number, transactionsIds: number[]): Promise<Array<{ transactionId: number }>> {
    return this.userTransactionRepository
      .createQueryBuilder('userTransaction')
      .select(['userTransaction.transactionId'])
      .where('userTransaction.userId = :userId', { userId })
      .andWhere('userTransaction.transactionId IN (:...transactionsIds)', { transactionsIds })
      .getRawMany()
  }

  async getByUserId(userId: number): Promise<Transaction[]> {
    const userTransactions = await this.userTransactionRepository
      .createQueryBuilder('userTransaction')
      .leftJoinAndSelect('userTransaction.transaction', 'transaction')
      .where('userTransaction.userId = :userId', { userId })
      .getMany();

    return userTransactions.map(ut => ut.transaction);
  }

  async createBulkUserTransactions(userId: number, transactions: Transaction[]): Promise<UserTransaction[]> {
    const user = await this.userRepository.findOne({ where: { id: userId } });
    if (!user) {
      throw new Error();
    }

    const transactionIds = transactions.map(t => t.id);
    const existingTransactions = await this.getFromIds(userId, transactionIds);
    const existingTransactionIds = new Set(existingTransactions.map(ut => ut.transactionId));

    const newUserTransactions = transactions
      .filter(t => !existingTransactionIds.has(t.id))
      .map(transaction => {
        const userTransaction = new UserTransaction();
        userTransaction.user = user;
        userTransaction.transaction = transaction;
        return userTransaction;
      });

    if (!newUserTransactions) {
      return []
    }

    return this.userTransactionRepository.save(newUserTransactions);
  }
}
