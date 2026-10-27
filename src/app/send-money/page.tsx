"use client"
import { resolve } from "path/win32";
import React from "react"
import { isCryptoKey } from "util/types";
import { LucideMessageSquareWarning, CheckSquare } from "lucide-react";
// import { useReducer , useState } from "react";

// payment state
export type TxStatus = 'IDLE' | 'SUBMITTING' | 'WAITING_FOR_GATEWAY' | 'SUCCESS' | 'FAILED';

// payment actions
type TxAction =
  | { type: 'START_SUBMIT' }
  | { type: 'GATEWAY_PROCESSING' }
  | { type: 'SET_SUCCESS' }
  | { type: 'SET_FAILED'; error: string };

// defining which state belongs to which action
function paymentReducer(state: TxStatus, action: TxAction): TxStatus {
  switch (action.type) {
    case 'START_SUBMIT':
      return 'SUBMITTING';
    case 'GATEWAY_PROCESSING':
      return 'WAITING_FOR_GATEWAY';
    case 'SET_SUCCESS':
      return 'SUCCESS';
    case 'SET_FAILED':
      return 'FAILED';
    default:
      return state;
  }
}

export default function SendMoney() {

    // 1. Initialize our state machine with 'IDLE' as the starting status
  const [status, dispatch] = React.useReducer(paymentReducer, 'IDLE');
  const [txRef, setTxRef] = React.useState<string | null>(null);
  // 2. Separate state to hold the error text when a transaction fail
   const [errorMessage, setErrorMessage] = React.useState<string | null>(null);


  
  const handlePayment = async () => {
    // If we are already processing a payment, stop right here!
  if (status === 'SUBMITTING' || status === 'WAITING_FOR_GATEWAY') {
    return;
  }
  setErrorMessage(null);

    let currentRef = txRef;
  if (!currentRef) {
    currentRef = `TX-${Math.random().toString(36).substring(2, 9).toUpperCase()}`;
    setTxRef(currentRef);
  }
  
  // This sends the action object to our paymentReducer blueprint
  dispatch({ type: 'START_SUBMIT' }); 
    try {
      // 1. Fire a real network POST request to our API handler
      const response = await fetch('/api/payments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          txRef: currentRef,
          amount: 5000,
        }),
      });

      // 2. Parse the incoming JSON data from the server
      const data = await response.json();

      // 3. Check if the server returned an error status code
      if (!response.ok) {
        throw new Error(data.error || 'Transaction failed on server');
      }

      // 4. If the server says success, update our state machine
      if (data.status === 'SUCCESS') {
        dispatch({ type: 'SET_SUCCESS' });
      }

    } catch (error) {
      const message = error instanceof Error ? error.message : "An unexpected transaction error occurred";
      setErrorMessage(message);
      dispatch({ type: 'SET_FAILED', error: message });
    }

  
};

  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4">
      <h1 className="text-2xl font-bold text-indigo-600">Send Money Engine</h1>
      <p className="text-gray-600 text-xs mb-6">Ref: {txRef || "Not generated yet"}</p>

      {/* dynamic payment status display */}
      <div className="mb-6 p-4 rounded-sm bg-gray-50 border border-gray-200">
        <div className="text-sm font-medium text-gray-700">Transaction Status</div>
        <div className="mt-1 text-sm font-semibold text-indigo-600 uppercase tracking-wider">
          {status.replace(/_/g, '')}
        </div>
      </div>

      {/* Error alert status box */}
      {errorMessage && (
      <div className="mb-6 p-3 rounded-sm bg-red-50 border border-red-200 text-red-600 font-medium">
 <LucideMessageSquareWarning className="h-5 w-5 text-yellow-400" /><span>{errorMessage}</span>
      </div>
      )}
      {/* success alert status box */}
      {status === 'SUCCESS' && (
        <div className="mb-6 p-3 rounded-sm bg-red-50 border border-green-200 text-red-600 font-medium">
           <CheckSquare className="h-5 w-5 text-yellow-400" /><span>Payment proccessed successfully</span>
        </div>
      )}
      {}
        <button 
        onClick={handlePayment}
        disabled={status === 'SUBMITTING' || status === 'WAITING_FOR_GATEWAY' || status === 'SUCCESS'}
        aria-busy={status === 'SUBMITTING' || status === 'WAITING_FOR_GATEWAY'}
        className=" w-30 py-2.5 bg-indigo-600 text-white font-medium text-sm rounded-sm transition-colors hover:bg-indigo-700 disable:text-gray-400 disabled:cursor-not-allowed"
      >
        {status === 'SUBMITTING' && "verifying Request..."}
        {status === 'WAITING_FOR_GATEWAY' && "Securing Gateway..."}
        {status === 'SUCCESS' && "Completed"}
        {status === 'FAILED' && "Retry payment"}
        {status === 'IDLE' && "Pay $5,000"}
      </button>
    </div>
  );
}