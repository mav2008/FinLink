export interface TransactionRecord {
  id: string;
  bank: string;
  accountNumber: string;
  amountMinor: number; // Always store money in kobo (integers) to avoid decimal bugs!
  status: 'PENDING' | 'POSTED' | 'FAILED';
  createdAt: string;
  idempotencyKey: string
}

// Starting server memory (₦50,000.00 available balance)
export const serverLedger = {
  availableBalanceMinor: 5000000,
  pendingHoldMinor: 0,
  transactions: [] as TransactionRecord[],
};
