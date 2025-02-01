export function extractArray(query: Record<string, string | string[]>): string[] {
    if (!query.transactionHashes) return [];

    return Array.isArray(query.transactionHashes) ? query.transactionHashes : [query.transactionHashes];
}