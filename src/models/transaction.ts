export class TransactionModel {
    transactionHash: string;
    transactionStatus: number | null;
    blockHash: string | null;
    blockNumber: number | null;
    from: string;
    to: string | null;
    input: string;
    contractAddress: string | null;
    logsCount: number;
    value: string;
}