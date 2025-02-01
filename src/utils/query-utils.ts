import { rlp } from "ethereumjs-util/dist/externals";

export function extractArray(query: Record<string, string | string[]>): string[] {
    if (!query.transactionHashes) return [];

    return Array.isArray(query.transactionHashes) ? query.transactionHashes : [query.transactionHashes];
}

export function extractHashesFromRplhex(rlphex: string): string[] {
    const buffer = Buffer.from(rlphex, 'hex');
    const decoded = rlp.decode(buffer);
    const parsed = decoded.toString();

    return parsed.split(',');
}