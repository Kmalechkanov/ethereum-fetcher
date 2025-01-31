import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AppService {

  private readonly ETH_NODE_URL;

  constructor(
    private configService: ConfigService
  ) {
    this.ETH_NODE_URL = this.configService.get<string>('ETH_NODE_URL');
  }

  async getTransactionsAsync(transactionHashes: string[]): Promise<any> {
    const url = new URL(this.ETH_NODE_URL);

    const requestData = {
      jsonrpc: '2.0',
      method: 'eth_getTransactionByHash',
      params: new Array<string>(),
      id: 1,
    };

    const responses = await Promise.all(transactionHashes.map(async (transactionHash) => {
      requestData.params = [transactionHash];
      requestData.params = [transactionHash];

      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestData),
      });

      const responseData = await response.json();

      return {
        "transactionHash": responseData.result.hash,
        // "transactionStatus": number, // the status of the transaction either 1 (success) or 0 (failure)
        "blockHash": responseData.result.transactionHash,
        "blockNumber": responseData.result.blockNumber,
        "from": responseData.result.from,
        "to": responseData.result.to,
        "input": responseData.result.input,
        // "contractAddress": string|null, // the ethereum address of the newly created contract if this transaction is contract creation
        // "logsCount": number, // number of log objects, which this transaction generated.
        "value": responseData.result.value,
      }
    }));

    return responses;
  }
}
