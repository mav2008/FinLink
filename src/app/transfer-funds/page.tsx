"use client";


import Link from 'next/link';
import { error } from 'node:console';
import React, { useEffect } from 'react';



type TransferState = {
  status: 'IDLE' | 'SUBMITTING' | 'CHECKING' | 'SUCCESS' | 'FAILED';
  errorMessage: string | null;
   hasAttemptedSubmit: boolean;
    wasDebited: boolean
};

type TransferAction = 
  | { type: 'START_SUBMISSION' }
  | { type: 'SET_CHECKING'}
  | { type: 'SET_SUCCESS' }
  | { type: 'SET_FAILURE'; payload: string ; wasDebited: boolean}
  | {type: 'SUBMIT_ATTEMPT_FAILED'};

function transferReducer(state: TransferState, action: TransferAction): TransferState {
  switch (action.type) {
    case 'START_SUBMISSION':
      return {...state, status: 'SUBMITTING', errorMessage: null, wasDebited:false };

case 'SET_CHECKING':
  return {
    ...state,
    status: 'CHECKING',
    errorMessage: 'Network timed out. We are checking your transaction status—please do not re-initiate.',
  };

      
    case 'SET_SUCCESS':
    return{...state, status: 'SUCCESS', errorMessage:null}

    
    case'SET_FAILURE':
    return{...state, status:'FAILED', errorMessage:action.payload ,wasDebited:action.wasDebited}
    
    case 'SUBMIT_ATTEMPT_FAILED':
  return { ...state, hasAttemptedSubmit: true };

    default:
      return state;
  }
}



export default function TransferPage() {

 // Inside your TransferPage component, before your validation rules:
const [selectedBank, setSelectedBank] = React.useState<string>("");
const [accountNumber, setAccountNumber] = React.useState<string>("");
const [amount, setAmount] = React.useState<string>("");
const [state, dispatch] = React.useReducer(transferReducer, {
  status: 'IDLE',
  errorMessage: null,
  hasAttemptedSubmit: false,
  wasDebited:false
});
// idepotency key to generate a unique key on transfer so even if the user retries after a timeout it sens the same key
const idempotencyKeyRef = React.useRef<string | null>(null);


  const isBankSelected = selectedBank !== "";
const isAccountValid = accountNumber.length === 10;
const isAmountValid = Number(amount) > 100;
const beneficiaryName= "Etoh maxwell"

const isvalid = isBankSelected&&isAmountValid&&isAccountValid

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault(); // Stops the page from refreshing
  
  if (!isvalid) {
dispatch({type: 'SUBMIT_ATTEMPT_FAILED'})
    return; // Block execution if rules aren't met
  }
 dispatch({ type: 'START_SUBMISSION' });

if (!idempotencyKeyRef.current) {
  idempotencyKeyRef.current = crypto.randomUUID();
}


  try {
    const response = await fetch('/api/transfer', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        bank: selectedBank,
        accountNumber: accountNumber,
        amountNaira: amount,
      }),
    });

    const data = await response.json();

    if (response.ok && data.success) {
     dispatch({type: 'SET_SUCCESS'})
    } else {
        const isPostDebitFailure = response.status >= 500
  dispatch({ type: 'SET_FAILURE', payload: data.error || 'Transfer failed', wasDebited: isPostDebitFailure})
  
    }
  } catch (error) {
  dispatch({ type: 'SET_CHECKING' })
  }
};



  return (
    state.status === 'SUCCESS' ? (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center p-4 pt-8">
        <div className="w-full max-w-md bg-white border border-gray-200 rounded-sm p-6 shadow-sm">
          <h2 className="text-xl font-bold text-green-600 mb-4">Transfer Successful!</h2>
          <p className="text-gray-600">Your funds have been transferred successfully.</p>
        </div>
      </div>
    ) : (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center p-4 pt-8">
        {/* Mobile-First Centered Container */}
        <div className="w-full max-w-md bg-white border border-gray-200 rounded-sm p-6 shadow-sm">
          
          {/* Header Navigation */}
        <header className="mb-6 flex items-center gap-2">
          <Link href="/wallet" className="block text-gray-400 hover:text-gray-600 text-sm font-medium">
            ← Back
          </Link>
          <h1 className="text-lg font-bold text-gray-800 tracking-tight">Send Money</h1>
        </header>
        <>

    {state.status === 'FAILED' && (
  <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-sm text-xs text-red-600 font-medium flex items-center justify-between gap-2">
    <span>{state.errorMessage}</span>
    {state.wasDebited && (
      <Link href="/disputes" className="shrink-0 underline font-bold text-red-700 hover:text-red-900">
        Track 24h Reversal →
      </Link>
    )}
  </div>
)}
    {state.status === 'CHECKING' && (
      <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-sm text-xs text-yellow-600 font-medium">
        {state.errorMessage}
      </div>
    )}

        {/* Transfer Form Elements */}
        <form onSubmit={handleSubmit} className="space-y-5">
          
          {/* Bank Selection Field ------------------*/}
          <div>
            <label className="block text-xs uppercase font-bold text-gray-400 tracking-wider mb-2">
              Select Destination Bank
            </label>
            <select  onChange={(e) => setSelectedBank(e.target.value)} className="w-full px-3 py-2.5 bg-white border border-gray-200 rounded-sm text-sm text-gray-700 focus:outline-none focus:border-indigo-500">
              <option value="">Choose a bank...</option>
              <option value="access">Access Bank</option>
              <option value="gtb">GTBank</option>
              <option value="zenith">Zenith Bank</option>
              <option value="moniepoint">Moniepoint</option>
            </select>
            {state.hasAttemptedSubmit&&!isBankSelected && (<p className='text-red-500 text-sm mt-0.5'>select a bank</p>)}
          </div>

          {/* Account Number Field--------------------- */}
          <div>
            <label className="block text-xs uppercase font-bold text-gray-400 tracking-wider mb-2">
              Account Number
            </label>
            <input 
              type="text" 
              pattern="[0-9]*" 
              maxLength={10}
              onChange={(e) => setAccountNumber(e.target.value)}
              placeholder="23456791"
              className="w-full px-3 py-2.5 border border-gray-200 rounded-sm text-sm tracking-widest text-gray-700 placeholder-gray-300 focus:outline-none focus:border-indigo-500"
            />
            {state.hasAttemptedSubmit&&!isAccountValid && (<p className='text-red-500 text-sm mt-0.5'>Account number must be up to 10 digits</p>)}
{accountNumber=== ""? !beneficiaryName:beneficiaryName && (
  <p className="text-xs font-semibold text-green-600 mt-1.5 transition-all">
    ✓ Beneficiary: {beneficiaryName}
  </p>
)}          </div>

          {/* Amount Field with Prefix -----------------------*/}
          <div>
            <label className="block text-xs uppercase font-bold text-gray-400 tracking-wider mb-2">
              Amount (Naira)
            </label>
            <div className="relative flex items-center">
              <span className="absolute left-3 text-gray-400 text-sm font-semibold select-none">
                ₦
              </span>
              <input 
              onChange={(e)=> setAmount(e.target.value)}
                type="number" 
                placeholder="0.00"
                className="w-full pl-8 pr-3 py-2.5 border border-gray-200 rounded-sm text-sm text-gray-700 font-medium placeholder-gray-300 focus:outline-none focus:border-indigo-500 [appearance:textfield] [&::-webkit-outer-spin-button]:margin-0 [&::-webkit-inner-spin-button]:margin-0"
              />
            </div>
              {state.hasAttemptedSubmit&&!isAmountValid && (<p className='text-red-500 text-sm mt-0.5'>100 naira is the minimum amount</p>)}
          </div>

          {/* Submission Action button */}
          <button 
          disabled={state.status === 'SUBMITTING'}
            type="submit"
            className="w-full mt-2 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold check text-sm rounded-sm transition-colors shadow-sm"
          >
           {state.status === 'SUBMITTING'
    ? 'Processing...'
    : state.status === 'CHECKING'
    ? 'Check Status Again'
    : 'Confirm Transfer'}
          </button>
        </form>
        </>

      </div>
    </div>)
  );
}
