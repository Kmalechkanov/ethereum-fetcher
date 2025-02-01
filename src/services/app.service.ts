import { Injectable } from '@nestjs/common';
import { TransactionService } from './transaction.service';

@Injectable()
export class AppService {
    constructor(
        private readonly transactionService: TransactionService,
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
}
