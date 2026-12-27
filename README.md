# FinTech — Safe Money & Wallet Prototype

## What the Application Does
**FinTech** is a digital wallet and money-transfer web app. It lets users check their available cash, see money currently on hold, send Naira to Nigerian bank accounts, control recurring subscription bills, and track refunds if a bank transfer gets stuck.

## Problem It Addresses
When people send money on their phones, bad internet connections and slow bank systems often cause scary mistakes:
1. **Double Charges on Network Drops:** If mobile data cuts out while sending money, standard apps say "Failed," so the user taps "Pay" again and accidentally pays twice.
2. **Unwanted Auto-Debits & Overdraft Fees:** If you pay a monthly bill (like internet or gym) on another bank app, your main bank might still pull the money automatically on the due date—charging you twice or hitting you with penalty fees on an empty account.
3. **Mystery Failed Transfers:** Sometimes money leaves your wallet, the transfer fails at the bank switch, and the app leaves you guessing when your refund will arrive.

## Technologies Used
* **Next.js (App Router):** Runs both the visual screens and the backend API routes in one project.
* **TypeScript:** Catches coding mistakes early by enforcing strict rules on how money and transaction records are shaped.
* **React (`useState`, `useEffect`, `useReducer`, `useRef`):** Manages screen updates, timers, and safe button locks.
* **Tailwind CSS:** Styles the clean, mobile-first screens.

## Features Implemented
* **Zero-Float Kobo Math:** Stores and calculates all money as whole integer **kobo** (`₦100 = 10,000 kobo`) so decimal rounding errors never happen.
* **Idempotent Transfers & `"We Are Checking"` State:** Gives every transfer attempt a unique ID (`crypto.randomUUID()`). If the internet drops mid-transfer, the app pauses in a safe verification state instead of letting you accidentally pay twice.
* **Two-Pocket Ledger Accounting:** Separates your **Available Balance** (cash you can spend now) from **Pending Holds** (cash frozen while a transfer or refund is being processed).
* **Direct-Debit Mandate Shield (`/mandates`):** Lets you mark a recurring bill as **"Paid Externally"** to lock the next auto-pull, pause any subscription, or turn on **"Hard Decline on Low Balance"** to block overdraft fees.
* **24-Hour Reversal SLA Tracker (`/disputes`):** Tracks failed debit holds with a live 24-hour countdown timer and a **1-Click Copy Escalation Receipt** button for bank support.

## Features Simulated
* **Bank Gateway Delay & Random Outcomes:** Simulates a 2-second bank network delay with a 70% success rate and 30% switch-timeout rate so you can test both outcomes safely.
* **Merchant Auto-Debit Pull Tester:** A fast-forward button on `/mandates` that pretends billing day has arrived to prove that double-pays and low-balance overdrafts get blocked.
* **24-Hour SLA Expiration & Auto-Refund:** Buttons on `/disputes` that fast-forward the 24-hour clock and return held funds back into your wallet balance.
* **In-Memory Server Ledger:** Stores balances and transaction history in server RAM while the app is running (resets to `₦50,000.00` when the server restarts).

## How to Run the Application Locally

1. **Clone the repository:**
   ```bash
   git clone https://github.com
   cd FinTech
   ```

2. **Install the required packages:**
   ```bash
   npm install
   ```

3. **Start the local development server:**
   ```bash
   npm run dev
   ```

4. **Open the app in your browser:**
   Visit [http://localhost:3000/wallet](http://localhost:3000/wallet) to explore the wallet, transfer engine, direct-debit shield, and dispute tracker.
