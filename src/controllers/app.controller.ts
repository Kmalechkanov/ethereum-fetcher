import { Controller, Get, Query } from '@nestjs/common';
import { extractArray, extractHashesFromRplhex } from '../utils/query-utils';
import { TransactionService } from '../services/transaction.service';
import { AppService } from '../services/app.service';
import { Body, Param, Post } from '@nestjs/common/decorators';
import { UserModel } from 'src/models/user.model';
import { AuthService } from 'src/services/auth.service';

@Controller()
export class AppController {
  constructor(
    private readonly transactionService: TransactionService,
    private readonly authService: AuthService,
    private readonly appService: AppService,
  ) {
  }

  // example url
  // http://localhost:300/lime/eth?transactionHashes=0xfc2b3b6db38a51db3b9cb95de29b719de8deb99630626e4b4b99df056ffb7f2e&transactionHashes=0x48603f7adff7fbfc2a10b22a6710331ee68f2e4d1cd73a584d57c8821df79356&transactionHashes=0xcbc920e7bb89cbcb540a469a16226bf1057825283ab8eac3f45d00811eef8a64&transactionHashes=0x6d604ffc644a282fca8cb8e778e1e3f8245d8bd1d49326e3016a3c878ba0cbbd

  @Get("eth")
  async getEthereum(
    @Query() transactionHashes: Record<string, string | string[]>
  ): Promise<any> {
    const hashes = extractArray(transactionHashes);

    return this.appService.getTransactionsFromHashes(hashes);
  }

  @Get("eth/:rlphex")
  async getEthereumFromRplhex(
    @Param("rlphex") rlphex: string, 
  ): Promise<any> {
    const hashes = extractHashesFromRplhex(rlphex);

    return this.appService.getTransactionsFromHashes(hashes); 
  }

  @Get("all")
  async getAllStoredEthereum(): Promise<any> {
    return (await this.transactionService.getAll()).map(transaction => {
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

  @Post("authenticate")
  async authenticate(
    @Body() userModel: UserModel,
  ): Promise<any> {
    return this.authService.authenticate(userModel);
  }
}
