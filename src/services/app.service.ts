import { Injectable } from '@nestjs/common';
import { TransactionModel } from 'src/models/transaction.model';
import { UserInterceptorModel } from 'src/models/user-interceptor.model';
import { EthersService } from './ethers.service';
import { TransactionService } from './transaction.service';

@Injectable()
export class AppService {
    constructor(
        private readonly transactionService: TransactionService,
        private readonly ethersService: EthersService,
    ) {
    }

    async separateStoredTransaction(hashes: string[]) {
        const result = {
            stored: new Array(),
            notStored: new Array<string>()
        }

        await Promise.all(hashes.map(async (hash) => {
            const transaction = await this.transactionService.findByHash(hash);
            if (!transaction) {
                result.notStored.push(hash);
                return;
            }

            result.stored.push({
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
            });
        }));

        return result;
    }

    async getTransactionsFromHashes(hashes: string[], user: UserInterceptorModel | null): Promise<any> {
        const transactionsResponse = {
            transactions: new Array<TransactionModel>
        };

        const storedTransactionsResult = await this.separateStoredTransaction(hashes);
        transactionsResponse.transactions = storedTransactionsResult.stored;

        const newTransactions = await this.ethersService.getTransactionsAsync(storedTransactionsResult.notStored);

        newTransactions.forEach(newTransaction => {
            this.transactionService.create(newTransaction)
            transactionsResponse.transactions.push(newTransaction);
        });

        return transactionsResponse;
    }
}
