import { NextResponse } from 'next/server';

// In-memory transaction ledger
const transactionLedger = new Map<string, { status: string; amount: number }>();

export async function POST(request: Request) {
  let body;
  
  // Safe Parse Step: Prevent any parsing crashes from returning HTML
  try {
    body = await request.json();
  } catch (parseError) {
    return NextResponse.json(
      { error: "Invalid JSON body provided in request" }, 
      { status: 400 }
    );
  }

  try {
    const { txRef, amount } = body;

    if (!txRef) {
      return NextResponse.json({ error: "Missing transaction reference" }, { status: 400 });
    }

    // 1. Idempotency Check
    if (transactionLedger.has(txRef)) {
      const savedTx = transactionLedger.get(txRef);
      return NextResponse.json({
        reference: txRef,
        status: savedTx?.status,
        message: "Idempotent response: This request was already processed.",
        isDuplicate: true
      });
    }

    // Simulate 2 seconds of server processing time
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // 2. Simulation Switch: Randomly succeed or fail
    const isSuccessful = Math.random() > 0.4;
    const finalStatus = isSuccessful ? 'SUCCESS' : 'FAILED';

    // Save the result into our ledger before responding
    transactionLedger.set(txRef, { status: finalStatus, amount });

    if (!isSuccessful) {
      return NextResponse.json({
        reference: txRef,
        error: "Insufficient funds in bank account"
      }, { status: 402 }); 
    }

    return NextResponse.json({
      reference: txRef,
      status: 'SUCCESS',
      message: "Payment processed completely!"
    });

  } catch (error) {
    return NextResponse.json({ error: "Internal server crash" }, { status: 500 });
  }
}