import { Controller, Get, Query, UseInterceptors, UseGuards } from '@nestjs/common';
import { extractArray, extractHashesFromRplhex } from '../utils/query-utils';
import { TransactionService } from '../services/transaction.service';
import { AppService } from '../services/app.service';
import { Body, Param, Post } from '@nestjs/common/decorators';
import { UserModel } from 'src/models/user.model';
import { AuthService } from 'src/services/auth.service';
import { AuthenticationInterceptor } from 'src/interceptors/authentication.interceptor';
import { User } from 'src/decorators/user.decorator';
import { UserInterceptorModel } from 'src/models/user-interceptor.model';
import { AuthenticatedGuard } from 'src/guards/authenticated.guard';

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

    const transactions = await this.appService.getTransactionsFromHashes(hashes);

    // async storing newly obtained transactions and saving when authenticated.
    this.appService.saveNewTransactions(transactions.ethersTransactions)
      .then(async (savedEthersTransactions) => {
        if (user && user.id) {
          this.appService.updateUserTransactionHistory(user.id, [
            ...savedEthersTransactions,
            ...transactions.dbTransactions,
          ]);
        }
      });

    return {
      transactions: [
        ...this.appService.mapTransactionsToModel(transactions.dbTransactions),
        ...transactions.ethersTransactions,
      ]
    };
  }

  @Get("eth/:rlphex")
  @UseInterceptors(AuthenticationInterceptor)
  async getEthereumFromRplhex(
    @Param("rlphex") rlphex: string,
    @User() user: UserInterceptorModel | null,
  ): Promise<any> {
    const hashes = extractHashesFromRplhex(rlphex);

    const transactions = await this.appService.getTransactionsFromHashes(hashes);

    // async storing newly obtained transactions and saving when authenticated.
    this.appService.saveNewTransactions(transactions.ethersTransactions)
      .then(async (savedEthersTransactions) => {
        if (user && user.id) {
          this.appService.updateUserTransactionHistory(user.id, [
            ...savedEthersTransactions,
            ...transactions.dbTransactions,
          ]);
        }
      });

    return {
      transactions: [
        ...this.appService.mapTransactionsToModel(transactions.dbTransactions),
        ...transactions.ethersTransactions,
      ]
    };
  }

  @Get("all")
  async getAllStoredTransactions(): Promise<any> {
    const allTransactions = await this.transactionService.getAll();

    return this.appService.mapTransactionsToModel(allTransactions);
  }

  @Get("my")
  @UseGuards(AuthenticatedGuard)
  @UseInterceptors(AuthenticationInterceptor)
  async getMyStoredTransactions(
    @User() user: UserInterceptorModel,
  ): Promise<any> {
    const allTransactions = await this.transactionService.getByUserId(user.id);

    return this.appService.mapTransactionsToModel(allTransactions);
  }

  @Post("authenticate")
  async authenticate(
    @Body() userModel: UserModel,
  ): Promise<any> {
    return this.authService.authenticate(userModel);
  }
}
