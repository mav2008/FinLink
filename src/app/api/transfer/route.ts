import { NextResponse } from 'next/server';
import { serverLedger, TransactionRecord } from '../ledger/route';

export async function POST(request: Request) {
  const { bank, accountNumber, amountNaira ,idempotencyKey} = await request.json();
  const amountMinor = Math.round(Number(amountNaira) * 100); // Convert Naira to Kobo

  // Security Gatekeeper Check: Enough money?
  if (amountMinor > serverLedger.availableBalanceMinor) {
    return NextResponse.json({ success: false, error: 'Insufficient balance' }, { status: 400 });
  }

  // STEP 1: Immediate Hold & PENDING Record
  serverLedger.availableBalanceMinor -= amountMinor;
  serverLedger.pendingHoldMinor += amountMinor;

  const newTx: TransactionRecord = {
    id: `TX-${Date.now()}`,
    idempotencyKey,
    bank,
    accountNumber,
    amountMinor,
    status: 'PENDING',
    createdAt: new Date().toISOString(),
  };
  serverLedger.transactions.unshift(newTx); // Add to top of history

  // STEP 2: Simulate 2-second external bank gateway delay
  await new Promise((resolve) => setTimeout(resolve, 2000));
  const isGatewaySuccess = Math.random() > 0.3; // 40% success rate


// STEP 3: Final Settlement
if (isGatewaySuccess) {
  serverLedger.pendingHoldMinor -= amountMinor; // Release hold because money left the bank
  newTx.status = 'POSTED';
  return NextResponse.json({ success: true, transaction: newTx });
} else {
  // Do NOT refund availableBalanceMinor yet! Keep amountMinor trapped in pendingHoldMinor
  newTx.status = 'FAILED';
  return NextResponse.json(
    { success: false, error: 'Switch timeout: Funds held in 24h reversal queue' },
    { status: 502 }
  );
}


  if (isGatewaySuccess) {
    newTx.status= 'POSTED'
    return NextResponse.json({ success: true, transaction: newTx });
  } else {
    newTx.status= 'FAILED' 
    serverLedger.availableBalanceMinor += amountMinor;
    return NextResponse.json({ success: false, error: 'Bank gateway declined transfer' }, { status: 502 });
  }
  return NextResponse.json(isGatewaySuccess)
}
