// import { get } from "http";


import { NextResponse } from 'next/server';
import { serverLedger } from '../ledger/store';


export async function GET() {
  return NextResponse.json(serverLedger);
}


