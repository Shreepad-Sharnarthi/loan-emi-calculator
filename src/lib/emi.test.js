import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calculateEmi, validateInputs } from './emi.js';

test('calculates EMI for a standard loan', () => {
  const result = calculateEmi({ amount: 500000, annualRate: 10, tenureMonths: 60 });
  assert.ok(Math.abs(result.emi - 10623.52) < 0.01);
  assert.ok(Math.abs(result.totalInterest - 137411.34) < 0.01);
});

test('handles 0% interest', () => {
  const result = calculateEmi({ amount: 120000, annualRate: 0, tenureMonths: 12 });
  assert.equal(result.emi, 10000);
  assert.equal(result.totalInterest, 0);
});

test('validates empty, out-of-range and fractional tenure', () => {
  const errors = validateInputs({ amount: '', annualRate: 60, tenureMonths: 12.5 });
  assert.match(errors.amount, /required/);
  assert.match(errors.annualRate, /between 0% and 50%/);
  assert.match(errors.tenureMonths, /whole number/);
});
