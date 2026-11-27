"use client";

import React from 'react';
import Link from 'next/link';


export interface MandateItem {
  id: string,
  merchant: string,
  amountMinor: number,
  nextDebitDate:string,
  status: 'SCHEDULED' | 'PAID_EXTERNALLY' | 'PAUSED'
}



export default function MandatesPage() {
  const [hardDeclineEnabled, setHardDeclineEnabled] = React.useState<boolean>(true);
const [mandates, setMandates] = React.useState<MandateItem[]>([
  {
    id: 'MND-1',
    merchant: 'MTN Fiber Broadband',
    amountMinor: 1500000, // ₦15,000.00
    nextDebitDate: 'Nov 25, 2026',
    status: 'SCHEDULED',
  },
  {
    id: 'MND-2',
    merchant: 'Gym Membership',
    amountMinor: 2500000, // ₦25,000.00
    nextDebitDate: 'Nov 28, 2026',
    status: 'PAID_EXTERNALLY',
  },
]);
const [demoBalanceMinor, setDemoBalanceMinor] = React.useState<number>(1000000); // ₦10,000.00
const [simAlert, setSimAlert] = React.useState<{ status: 'BLOCKED' | 'DANGER' | 'OK'; message: string } | null>(null);
const updateMandateStatus = (id: string, newStatus: MandateItem['status']) => {
  setMandates((prev) =>
    prev.map((item) =>
  item.id === id ? {...item, status:newStatus }: item
    
    )
  );
};

const handleSimulatePull = (mandate: MandateItem) => {
  // 1. Check if user locked this cycle as Paid Externally or Paused
  if (mandate.status !== 'SCHEDULED') {
    setSimAlert({
      status: 'BLOCKED',
      message: `🛡️ Double-Pay Blocked: "${mandate.merchant}" is marked ${mandate.status.replace('_', ' ')}. ₦0.00 deducted.`,
    });
    return;
  }

  // 2. Check if balance is too low and Hard Decline Shield is ON
  if (demoBalanceMinor < mandate.amountMinor) {
    if (hardDeclineEnabled) {
      setSimAlert({
        status: 'BLOCKED',
        message: `🛡️ Hard Decline Triggered: Balance (₦${(demoBalanceMinor / 100).toLocaleString()}) is below ₦${(mandate.amountMinor / 100).toLocaleString()}. Overdraft & penalty fees blocked!`,
      });
    } else {
      setSimAlert({
        status: 'DANGER',
        message: `⚠️ Overdraft Forced: Bank paid ₦${(mandate.amountMinor / 100).toLocaleString()} on credit + added a penalty fee!`,
      });
    }
    return;
  }

  // 3. Otherwise process normal scheduled debit
  setDemoBalanceMinor((prev) => prev - mandate.amountMinor);
  setSimAlert({
    status: 'OK',
    message: `✓ Scheduled Debit Approved: ₦${(mandate.amountMinor / 100).toLocaleString()} deducted.`,
  });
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
            <h1 className="text-lg font-bold text-gray-800 tracking-tight">Direct-Debit Shield</h1>
          </div>
          <span className="text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 bg-indigo-50 text-indigo-600 rounded-sm">
            Active Protection
          </span>
        </header>

        {/* Global Overdraft / Penalty Fee Protection Banner */}
        <section className="mb-6 p-4 bg-indigo-50/60 border border-indigo-100 rounded-sm flex items-start justify-between gap-3">
          <div>
            <h2 className="text-xs uppercase font-bold text-indigo-900 tracking-wider">
              Hard Decline on Low Balance
            </h2>
            <p className="text-xs text-gray-600 mt-1 leading-relaxed">
              Block banks from force-paying debits on an empty balance or charging penalty fees.
            </p>
          </div>
          {/* TODO: Connect this toggle button to a boolean state */}
          <button
            type="button"
            className="shrink-0 px-3 py-1.5 bg-indigo-600 text-white text-xs font-semibold rounded-sm"
            onClick={() => setHardDeclineEnabled((prev) => !prev)} //on => off
          >
            {hardDeclineEnabled ? 'ON' : 'OFF'}
          </button>
        </section>

        {/* Live Simulation Balance & Alert Banner */}
<div className="mb-4 p-3 bg-gray-50 border border-gray-200 rounded-sm flex justify-between items-center text-xs">
  <span className="text-gray-500 font-medium">Simulated Account Balance:</span>
  <span className="font-bold text-gray-800">
    ₦{(demoBalanceMinor / 100).toLocaleString('en-NG', { minimumFractionDigits: 2 })}
  </span>
</div>

{simAlert && (
  <div className={`mb-4 p-3 border rounded-sm text-xs font-medium ${
    simAlert.status === 'BLOCKED' ? 'bg-green-50 border-green-200 text-green-800' :
    simAlert.status === 'DANGER' ? 'bg-red-50 border-red-200 text-red-700' :
    'bg-indigo-50 border-indigo-200 text-indigo-800'
  }`}>
    {simAlert.message}
  </div>
)}


        {/* Active Recurring Mandates Section */}
        <section>
          <h3 className="text-xs uppercase font-bold text-gray-400 tracking-wider mb-3">
            Scheduled Recurring Debits
          </h3>

          <div className="space-y-4">
            {/* Mandate Card 1 (Active Example) */}
      {mandates.map((mandate) => (
  <div key={mandate.id} className="p-4 border border-gray-200 rounded-sm bg-white">
    <div className="flex  justify-between items-start">
      <div>
        <h4 className="text-sm font-bold text-gray-800">{mandate.merchant}</h4>
        <p className="text-xs text-gray-400 mt-0.5">Next auto-pull: {mandate.nextDebitDate}</p>
      </div>
      <div className='text-right flex flex-col gap-3'>
      <div className="text-right">
        <p className={`text-sm font-bold ${mandate.status !== 'SCHEDULED' ? 'text-gray-400 line-through' : 'text-gray-800'}`}>
          ₦{(mandate.amountMinor / 100).toLocaleString('en-NG', { minimumFractionDigits: 2 })}
        </p>
        <span className="inline-block mt-1 text-[10px] font-bold uppercase px-2 py-0.5 bg-indigo-50 text-indigo-700 rounded-sm">
          {mandate.status.replace('_', ' ')}
        </span>
      </div>
        <button type='button' onClick={() => handleSimulatePull(mandate)}  className='text-sm'>simulate pull</button>
      </div>
    </div>
{mandate.status === 'SCHEDULED' ? (
  <div className='flex gap-3'>
  <button 
    type="button"
  onClick={() => updateMandateStatus(mandate.id, 'PAID_EXTERNALLY')}
  className="inline-block mt-1 text-[10px] font-bold uppercase px-2 py-0.5 bg-yellow-100 text-yellow-800 rounded-sm">
             paid externally        </button>
 <button 
   type="button"
  onClick={() => updateMandateStatus(mandate.id, 'PAUSED')}
 className="inline-block mt-1 text-[10px] font-bold uppercase px-1 py-0.2 bg-gray-400 text-black rounded-sm">   pause </button>
 </div> ):
  (<button 
   type="button"
  onClick={() => updateMandateStatus(mandate.id, 'SCHEDULED')}
 className="inline-block mt-1 text-[10px] font-bold uppercase px-1 py-0.2 bg-red-300 text-white rounded-sm"> unto </button>) }
 
  </div>
))}


          </div>
        </section>

      </div>
    </div>
  );
}
