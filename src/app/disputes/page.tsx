"use client";
import { TransactionRecord } from '../api/ledger/route';


import React from 'react';
import Link from 'next/link';

export default function DisputesPage() {

const [disputedTx, setDisputedTx] = React.useState<TransactionRecord | null>(null);
const [secondsLeft, setSecondsLeft] = React.useState<number>(86382); // 23h 59m 42s
const [copiedReceipt, setCopiedReceipt] = React.useState<boolean>(false);

// 1. Pull the latest failed/held transaction from your live server ledger
React.useEffect(() => {
  const fetchLatestDispute = async () => {
    try {
      const response = await fetch('/api/wallet');
      const data = await response.json();
      const latestFailed = data.transactions?.find(
        (tx: TransactionRecord) => tx.status === 'FAILED' || tx.status === 'PENDING'
      );
      if (latestFailed) {
        setDisputedTx(latestFailed);
      }
    } catch (error) {
      console.error('Failed to load dispute record:', error);
    }
  };

  fetchLatestDispute();
}, []);

// 2. Live 1-second countdown timer
React.useEffect(() => {
  if (secondsLeft <= 0) return;

  const timer = setInterval(() => {
    setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
  }, 1000);

  return () => clearInterval(timer);
}, [secondsLeft]);


const isSlaBreached = secondsLeft === 0;

// Format seconds into HH:MM:SS
const formatCountdown = (totalSeconds: number) => {
  const hrs = String(Math.floor(totalSeconds / 3600)).padStart(2, '0');
  const mins = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
  const secs = String(totalSeconds % 60).padStart(2, '0');
  return `${hrs}:${mins}:${secs}`;
};

// Display values (uses real transfer data if found, otherwise clean fallback)
const bankLabel = disputedTx ? disputedTx.bank.toUpperCase() : 'GTBANK';
const accountLabel = disputedTx ? disputedTx.accountNumber : '0123456789';
const refLabel = disputedTx ? disputedTx.id : 'NIBSS-99482710';
const amountNairaFormatted = disputedTx
  ? (disputedTx.amountMinor / 100).toLocaleString('en-NG', { minimumFractionDigits: 2 })
  : '25,000.00';

const handleCopyReceipt = () => {
  const receiptText = `CBN 24H REVERSAL DISPUTE RECEIPT\nRef: ${refLabel}\nDestination: ${bankLabel} (${accountLabel})\nAmount Held: ₦${amountNairaFormatted}\nSLA Status: ${isSlaBreached ? 'BREACHED (>24h)' : 'ACTIVE'}`;
  navigator.clipboard.writeText(receiptText);
  setCopiedReceipt(true);
  setTimeout(() => setCopiedReceipt(false), 2500);
};


  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center p-4 pt-8">
      {/* Mobile-First Centered Container */}
      <div className="w-full max-w-md bg-white border border-gray-200 rounded-sm p-6 shadow-sm">
        
        {/* Header Navigation */}
        <header className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Link href="/wallet" className="text-gray-400 hover:text-gray-600 text-sm font-medium">
              ← Back
            </Link>
            <h1 className="text-lg font-bold text-gray-800 tracking-tight">Reversal SLA Tracker</h1>
          </div>
          <span className="text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 bg-indigo-50 text-indigo-600 rounded-sm">
            CBN 24h Rule
          </span>
        </header>

        {/* Disputed Transaction Summary Card */}
        <section className="p-4 border border-gray-200 rounded-sm bg-gray-50/60 mb-6">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs uppercase font-bold text-gray-400 tracking-wider">Failed Debit Hold</p>
              <h2 className="text-sm font-bold text-gray-800 mt-1">{bankLabel} • {accountLabel}</h2>
              <p className="text-xs text-gray-500 mt-0.5">Ref: {refLabel}</p>
            </div>
            <div className="text-right">
              <p className="text-base font-bold text-gray-900">₦{amountNairaFormatted}</p>
             
              <span className="inline-block mt-1 text-[10px] font-bold uppercase px-2 py-0.5 bg-yellow-100 text-yellow-800 rounded-sm">
                Reversal Queued
              </span>
            </div>
          </div>

          {/* 24-Hour SLA Countdown Box */}
          <div className="mt-4 pt-3 border-t border-gray-200 flex items-center justify-between">
            <span className="text-xs font-medium text-gray-600">Auto-Reversal Deadline:</span>
           
            <span className="font-mono text-sm font-bold text-indigo-600">
              {formatCountdown(secondsLeft)}
            </span>
          </div>
        </section>

        {/* 3-Step Settlement Pipeline */}
        <section className="mb-6">
          <h3 className="text-xs uppercase font-bold text-gray-400 tracking-wider mb-3">
            Settlement Trail
          </h3>
          <ol className="space-y-3 text-xs border-l-2 border-indigo-200 ml-2 pl-4">
            <li>
              <p className="font-bold text-gray-800">1. Wallet Debited</p>
              <p className="text-gray-500">₦{amountNairaFormatted} moved to inter-bank suspense hold.</p>
            </li>
            <li>
              <p className="font-bold text-gray-800">2. NIBSS Switch Timeout</p>
              <p className="text-gray-500">Destination bank did not acknowledge credit in time.</p>
            </li>
            <li>
              <p className="font-bold text-indigo-600">3. Automated Reversal Queued</p>
              <p className="text-gray-500">Funds must return automatically within 24 hours.</p>
            </li>
          </ol>
        </section>

        {/* Action & Simulation Controls */}
        <div className="space-y-2.5">
          
          <button
            type="button"
            onClick={handleCopyReceipt}
            className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-sm transition-colors shadow-sm"
          >
             {copiedReceipt ? '✓ Escalation Receipt Copied!' : 'Copy Escalation Receipt'}
          </button>

          <button
            type="button"
            onClick={() => setSecondsLeft(0)}
            className="w-full py-2 bg-white hover:bg-gray-50 text-gray-700 border border-gray-200 text-xs font-medium rounded-sm transition-colors"
          >
            Simulate 24h SLA Expiration
          </button>
        </div>

      </div>
    </div>
  );
}
