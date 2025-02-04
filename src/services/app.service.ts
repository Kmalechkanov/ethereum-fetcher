import { Injectable } from '@nestjs/common';
import { Transaction } from 'src/entities/transaction.entity';
import { TransactionModel } from 'src/models/transaction.model';
import { EthersService } from './ethers.service';
import { TransactionService } from './transaction.service';
import { UserService } from './user.service';

@Injectable()
export class AppService {
    constructor(
        private readonly transactionService: TransactionService,
        private readonly ethersService: EthersService,
        private readonly userService: UserService,
    ) {
    }

    async getTransactionsFromHashes(hashes: string[]): Promise<{
        ethersTransactions: TransactionModel[];
        dbTransactions: Transaction[];
    }> {
        const transactions = {
            ethersTransactions: new Array<TransactionModel>(),
            dbTransactions: new Array<Transaction>(),
        };

        const transactionsStatus = await this.transactionService.getTransactionsWithStatus(hashes);
        transactions.dbTransactions = transactionsStatus.stored;

        transactions.ethersTransactions = await this.ethersService.getTransactions(transactionsStatus.notStored);

        return transactions;
    }

    saveNewTransactions(transactions: TransactionModel[]): Promise<Transaction[]> {
        return this.transactionService.createBulk(transactions);
    }

    updateUserTransactionHistory(userId: number, transactions: Transaction[]): void {
        this.userService.createBulkUserTransactions(userId, transactions);
    }

    mapTransactionsToModel(transactions: Transaction[]): TransactionModel[] {
        return transactions.map(transaction => {
            return {
                transactionHash: transaction.hash,
                transactionStatus: transaction.status,
                blockHash: transaction.blockHash,
                blockNumber: Number(transaction.blockNumber),
                from: transaction.from,
                to: transaction.to,
                input: transaction.input,
                contractAddress: transaction.contractAddress,
                logsCount: transaction.logsCount,
                value: transaction.value,
            }
        });
    }
}
