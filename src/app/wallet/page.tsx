"use client";

import Link from 'next/link';
import React from 'react';
import { TransactionRecord } from '../api/ledger/route'








export default function WalletDashboard() {

  const [availableMinor, setAvailableMinor] = React.useState<number>(0);
const [pendingMinor, setPendingMinor] = React.useState<number>(0);
const [transactions, setTransactions] = React.useState<TransactionRecord[]>([]);
const [isLoading, setIsLoading] = React.useState<boolean>(true);

React.useEffect(() => {
  const loadWallet = async () => {
    try {
      const response = await fetch('/api/wallet');
      const data = await response.json();
setAvailableMinor(data.availableBalanceMinor);
setPendingMinor(data.pendingHoldMinor);
setTransactions(data.transactions);
    } catch (error) {
      console.error('Failed to load wallet:', error);
    } finally {
      setIsLoading(false)
    }
  };

  loadWallet();
}, []);


  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center p-4 pt-8">
      {/* Mobile-First Centered Container */}
      <div className="w-full max-w-md bg-white border border-gray-200 rounded-sm p-6 shadow-sm">
        
        {/* Header App Branding */}
        <header className="mb-6 flex justify-between items-center">
          <h1 className="text-xl font-bold text-indigo-600 tracking-tight">FinLInk</h1>
          <span className="h-2 w-2 rounded-full bg-green-500" title="System Online"></span>
        </header>

        {/* Balance Card Component */}
        <section className="bg-indigo-600 rounded-sm p-5 text-white mb-6">
          <span className="text-xs uppercase font-semibold tracking-wider opacity-75">Available Balance</span>
          <h2 className="text-3xl font-bold mt-1">₦{(availableMinor / 100).toLocaleString('en-NG', { minimumFractionDigits: 2 })}
</h2>
          
          {/* Pending Indicator Container Area */}
          {/* TODO: This container should render conditionally only when pending holds exist */}
          <div className="mt-4 pt-3 border-t border-indigo-500/50 flex justify-between items-center text-xs opacity-90">
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-yellow-400 animate-pulse"></span>
              Pending Holds:
            </span>
            <span className="font-semibold">₦{(pendingMinor / 100).toLocaleString('en-NG', { minimumFractionDigits: 2 })}
</span>
          </div>
        </section>

        {/* Action Button Navigation Area */}
      <nav className="mb-6 grid grid-cols-2 gap-3">
  <Link
    href="/transfer-funds"
    className="py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-sm rounded-sm text-center transition-colors shadow-sm"
  >
    Send Money
  </Link>
  <Link
    href="/mandate"
    className="py-2.5 bg-white hover:bg-gray-50 text-indigo-600 border border-indigo-200 font-medium text-sm rounded-sm text-center transition-colors"
  >
    Debit Shield
  </Link>
</nav>


        {/* Recent Transactions Feed Section */}
        <section>
          <h3 className="text-xs uppercase font-bold text-gray-400 tracking-wider mb-3">Recent Transactions</h3>
          
         {transactions.length === 0 ? (
  <div className="border border-dashed border-gray-200 bg-gray-50 rounded-sm py-10 px-4 text-center">
    <p className="text-sm font-medium text-gray-500">Your ledger history is empty</p>
    <p className="text-xs text-gray-400 mt-1">Completed or pending transfers will appear here.</p>
  </div>
) : (
  <div className="space-y-3">
    {transactions.map((tx) => (
      <div key={tx.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-sm text-sm">
        <div>
          <p className="font-semibold text-gray-800 uppercase">{tx.bank} • {tx.accountNumber}</p>
          <p className="text-xs text-gray-400 mt-0.5">{tx.id}</p>
        </div>
        <div className="text-right">
          <p className="font-bold text-gray-800">
            -₦{(tx.amountMinor / 100).toLocaleString('en-NG', { minimumFractionDigits: 2 })}
          </p>
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-sm ${
            tx.status === 'POSTED' ? 'bg-green-100 text-green-700' :
            tx.status === 'FAILED' ? 'bg-red-100 text-red-700' :
            'bg-yellow-100 text-yellow-700'
          }`}>
            {tx.status}
          </span>
        </div>
      </div>
    ))}
  </div>
)}

        </section>

      </div>
    </div>
  );
}
