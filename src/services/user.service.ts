import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Transaction } from "src/entities/transaction.entity";
import { UserTransaction } from "src/entities/user-transaction.entity";
import { User } from "src/entities/user.entity";
import { UserModel } from "src/models/user.model";
import { Repository } from "typeorm";
import { EncryptionService } from "./encryption.service";

@Injectable()
export class UserService {
    constructor(
        @InjectRepository(User) private readonly userRepository: Repository<User>,
        @InjectRepository(UserTransaction) private readonly userTransactionRepository: Repository<UserTransaction>,
        private encpytionService: EncryptionService,
    ) {
    }

    // skipping validation for now. users will be only seeded with valid data.
    async create(user: UserModel): Promise<User> {
        const newUser: User = new User();
        newUser.username = user.username;
        newUser.password = await this.encpytionService.hashPassword(user.password);

        return this.userRepository.save(newUser);
    }

    async getByUsername(username: string): Promise<User | null> {
        return this.userRepository.findOne({ where: { username } });
    }

    async getExistingTransactions(userId: number, transactionsIds: number[]): Promise<Array<{transactionId: number}>> {
        return this.userTransactionRepository
            .createQueryBuilder('userTransaction')
            .select(['userTransaction.transactionId'])
            .where('userTransaction.userId = :userId', { userId })
            .andWhere('userTransaction.transactionId IN (:...transactionsIds)', { transactionsIds })
            .getRawMany()
    }

    async createBulkUserTransactions(userId: number, transactions: Transaction[]): Promise<UserTransaction[]> {
        const user = await this.userRepository.findOne({ where: { id: userId } });
        if (!user) {
            throw new Error();
        }

        const transactionIds = transactions.map(t => t.id);
        const existingTransactions = await this.getExistingTransactions(userId, transactionIds);
        const existingTransactionIds = new Set(existingTransactions.map(ut => ut.transactionId));

        const newUserTransactions = transactions
            .filter(t => !existingTransactionIds.has(t.id))
            .map(transaction => {
                const userTransaction = new UserTransaction();
                userTransaction.user = user;
                userTransaction.transaction = transaction;
                return userTransaction;
            });

        if(!newUserTransactions){
            return []
        }

        return this.userTransactionRepository.save(newUserTransactions);
    }
}