import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ethers } from 'ethers';
import { TransactionModel } from '../models/transaction.model';

@Injectable()
export class EthersService {

  private readonly ETH_NODE_URL: string;
  private provider: ethers.JsonRpcProvider;

  constructor(
    private configService: ConfigService
  ) {
    this.ETH_NODE_URL = this.configService.get<string>('ETH_NODE_URL')!;

    this.provider = new ethers.JsonRpcProvider(this.ETH_NODE_URL);
  }

  async getTransactionsAsync(transactionHashes: string[]): Promise<TransactionModel[]> {
    const responses = await Promise.all(transactionHashes.map(async (transactionHash) => {
      return await this.getTransactionAsync(transactionHash)
    }));

    // typescript shitty way to clear null values 
    return responses.filter((e): e is Exclude<typeof e, null> => e !== null);
  }

  async getTransactionAsync(transactionHash: string): Promise<TransactionModel | null> {
    const transaction = await this.provider.getTransaction(transactionHash);
    const transactionRecipt = await this.provider.getTransactionReceipt(transactionHash);

    if (!transaction) {
      console.error(`Transaction ${transactionHash} not found`);
      return null;
    }
    if (!transactionRecipt) {
      console.log(`Transaction recipt not found for ${transactionHash}`);
    }

    return {
      transactionHash: transaction.hash, // Example is with lower case.
      transactionStatus: transactionRecipt?.status || 0,
      blockHash: transaction.blockHash,
      blockNumber: Number(transaction.blockNumber),
      from: transaction.from,
      to: transaction.to,
      input: transaction.data,
      contractAddress: transactionRecipt?.contractAddress || null,
      logsCount: transactionRecipt?.logs.length || 0,
      value: transaction.value.toString(),
    }
  }
}
