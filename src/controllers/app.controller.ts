import { Controller, Get, Query, Req, UseInterceptors } from '@nestjs/common';
import { extractArray, extractHashesFromRplhex } from '../utils/query-utils';
import { TransactionService } from '../services/transaction.service';
import { AppService } from '../services/app.service';
import { Body, Param, Post } from '@nestjs/common/decorators';
import { UserModel } from 'src/models/user.model';
import { AuthService } from 'src/services/auth.service';
import { AuthenticationInterceptor } from 'src/interceptors/authentication.interceptor';
import { User } from 'src/decorators/user.decorator';
import { UserInterceptorModel } from 'src/models/user-interceptor.model';

@Controller()
export class AppController {
  constructor(
    private readonly transactionService: TransactionService,
    private readonly authService: AuthService,
    private readonly appService: AppService,
  ) {
  }

  @Get("eth")
  @UseInterceptors(AuthenticationInterceptor)
  async getEthereum(
    @Query() transactionHashes: Record<string, string | string[]>,
    @User() user: UserInterceptorModel | null,
  ): Promise<any> {
    const hashes = extractArray(transactionHashes);

    return this.appService.getTransactionsFromHashes(hashes, user);
  }

  @Get("eth/:rlphex")
  @UseInterceptors(AuthenticationInterceptor)
  async getEthereumFromRplhex(
    @Param("rlphex") rlphex: string,
    @User() user: UserInterceptorModel | null,
  ): Promise<any> {
    const hashes = extractHashesFromRplhex(rlphex, );

    return this.appService.getTransactionsFromHashes(hashes, user);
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
