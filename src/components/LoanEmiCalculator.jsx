import { useMemo, useState } from 'react';
import { calculateEmi, formatINR, validateInputs } from '../lib/emi.js';

const FIELDS = [
  { name: 'amount', label: 'Loan amount', unit: '₹', min: 1000, max: 5000000, step: 1000 },
  { name: 'annualRate', label: 'Interest rate (per year)', unit: '%', min: 0, max: 30, step: 0.1 },
  { name: 'tenureMonths', label: 'Tenure', unit: 'months', min: 1, max: 360, step: 1 },
];

export default function LoanEmiCalculator() {
  const [values, setValues] = useState({ amount: 500000, annualRate: 10, tenureMonths: 60 });
  const [touched, setTouched] = useState({});

  const errors = validateInputs(values);
  const isValid = Object.keys(errors).length === 0;
  const result = useMemo(() => (isValid ? calculateEmi(values) : null), [values, isValid]);

  const update = (name, value) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  return (
    <section className="calculator" aria-labelledby="emi-title">
      <h1 id="emi-title">Loan EMI Calculator</h1>
      <p className="subtitle">Enter your loan details to see the monthly EMI and total interest.</p>

      {FIELDS.map(({ name, label, unit, min, max, step }) => (
        <div className="field" key={name}>
          <label htmlFor={name}>
            {label} <span className="unit">({unit})</span>
          </label>
          <input
            id={name}
            name={name}
            type="number"
            inputMode="decimal"
            min={min}
            max={max}
            step={step}
            value={values[name]}
            aria-invalid={Boolean(touched[name] && errors[name])}
            aria-describedby={touched[name] && errors[name] ? `${name}-error` : undefined}
            onChange={(e) => update(name, e.target.value)}
            onBlur={() => setTouched((prev) => ({ ...prev, [name]: true }))}
          />
          <input
            type="range"
            aria-label={`${label} slider`}
            min={min}
            max={max}
            step={step}
            value={Number.isFinite(Number(values[name])) ? Math.min(max, Math.max(min, Number(values[name]))) : min}
            onChange={(e) => update(name, e.target.value)}
          />
          {touched[name] && errors[name] && (
            <p className="error" id={`${name}-error`} role="alert">{errors[name]}</p>
          )}
        </div>
      ))}

      <div className="results" aria-live="polite">
        {result ? (
          <>
            <div className="result primary">
              <span>Monthly EMI</span>
              <strong>{formatINR(result.emi)}</strong>
            </div>
            <div className="result">
              <span>Total interest</span>
              <strong>{formatINR(result.totalInterest)}</strong>
            </div>
            <div className="result">
              <span>Total payable</span>
              <strong>{formatINR(result.totalPayable)}</strong>
            </div>
          </>
        ) : (
          <p className="hint">Fix the highlighted fields to see your EMI.</p>
        )}
      </div>
    </section>
  );
}
