# Loan EMI Calculator

A small React web component that calculates the monthly EMI (Equated Monthly
Installment), total interest, and total payable amount for a loan.

**Live demo:** https://loan-emi-calculator-phi-six.vercel.app/

## Features

- Inputs for loan amount (₹), annual interest rate (%), and tenure (months),
  each with a synced slider
- Input validation with inline error messages (required fields, sensible
  ranges, whole-number tenure, 0% interest supported)
- Live output: monthly EMI, total interest, and total payable, formatted in
  Indian Rupees (en-IN)
- Pure calculation logic in `src/lib/emi.js`, covered by unit tests

## Formula

```
r = annualRate / 12 / 100        (monthly interest rate)
EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)
```

where `P` is the principal and `n` is the tenure in months. When the rate is
0%, EMI is simply `P / n`.

Example: ₹5,00,000 at 10% per year for 60 months → EMI ₹10,624,
total interest ₹1,37,411.

## Run locally

```bash
npm install
npm run dev
```

## Test

```bash
npm test
```

## Build

```bash
npm run build
```

## Structure

- `src/components/LoanEmiCalculator.jsx` — the calculator component (drop it
  into any React app; it needs only `src/lib/emi.js` and basic CSS)
- `src/lib/emi.js` — validation + EMI calculation
- `src/lib/emi.test.js` — unit tests (Node's built-in test runner)
