// import { get } from "http";


import { NextResponse } from 'next/server';
import { serverLedger } from '../ledger/route';


export async function GET() {
  return NextResponse.json(serverLedger);
}


