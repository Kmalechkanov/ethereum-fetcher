import { Controller, Get, Query } from '@nestjs/common';
import { AppService } from './ethereum.service';
import { extractArray } from './query-utils';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
  ) {

  }

  // example url
  // http://localhost:3001/lime/eth?transactionHashes=0xfc2b3b6db38a51db3b9cb95de29b719de8deb99630626e4b4b99df056ffb7f2e&transactionHashes=0xfc2b3b6db38a51db3b9cb95de29b719de8deb99630626e4b4b99df056ffb7f2e

  @Get("eth")
  async getEthereum(
    @Query() transactionHashes: Record<string, string | string[]>
  ): Promise<string> {
    const hashes = extractArray(transactionHashes);
    console.log(hashes)
    const transactions = await this.appService.getTransactionsAsync(hashes);
    console.log(transactions);

    return transactions;
  }
}
