import { NextResponse } from 'next/server';
import { serverLedger } from '@/app/api/ledger/store';

export async function POST(request: Request) {
  const { txId } = await request.json();

  const tx = serverLedger.transactions.find((item) => item.id === txId);

  if (!tx || tx.status !== 'FAILED') {
    return NextResponse.json(
      { success: false, error: 'No active failed debit hold found for this reference.' },
      { status: 400 }
    );
  }

  // Move funds from Pending Hold back into Available Balance
  serverLedger.pendingHoldMinor -= tx.amountMinor;
  serverLedger.availableBalanceMinor += tx.amountMinor;
  tx.status = 'POSTED'; // Mark settled/reversed so it cannot be refunded twice

  return NextResponse.json({
    success: true,
    refundedMinor: tx.amountMinor,
  });
}
