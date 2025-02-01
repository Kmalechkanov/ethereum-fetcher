import { Controller, Get, Query } from '@nestjs/common';
import { EthersService } from './ethers.service';
import { TransactionModel } from './models/transaction';
import { extractArray } from './query-utils';

@Controller()
export class AppController {
  constructor(
    private readonly ethersService: EthersService,
  ) {

  }

  // example url
  // http://localhost:300/lime/eth?transactionHashes=0xfc2b3b6db38a51db3b9cb95de29b719de8deb99630626e4b4b99df056ffb7f2e&transactionHashes=0x48603f7adff7fbfc2a10b22a6710331ee68f2e4d1cd73a584d57c8821df79356&transactionHashes=0xcbc920e7bb89cbcb540a469a16226bf1057825283ab8eac3f45d00811eef8a64&transactionHashes=0x6d604ffc644a282fca8cb8e778e1e3f8245d8bd1d49326e3016a3c878ba0cbbd

  @Get("eth")
  async getEthereum(
    @Query() transactionHashes: Record<string, string | string[]>
  ): Promise<TransactionModel[]> {
    const hashes = extractArray(transactionHashes);

    const transactions = await this.ethersService.getTransactionsAsync(hashes);
    return transactions;
  }
}
