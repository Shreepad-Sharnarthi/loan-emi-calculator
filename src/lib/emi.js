export const LIMITS = {
  amount: { min: 1000, max: 100000000, label: 'Loan amount' },
  annualRate: { min: 0, max: 50, label: 'Interest rate' },
  tenureMonths: { min: 1, max: 600, label: 'Tenure' },
};

export function validateInputs({ amount, annualRate, tenureMonths }) {
  const errors = {};
  const values = { amount, annualRate, tenureMonths };

  for (const [field, raw] of Object.entries(values)) {
    const { min, max, label } = LIMITS[field];
    if (raw === '' || raw === null || raw === undefined) {
      errors[field] = `${label} is required.`;
      continue;
    }
    const value = Number(raw);
    if (!Number.isFinite(value)) {
      errors[field] = `${label} must be a number.`;
    } else if (value < min || value > max) {
      errors[field] =
        field === 'amount'
          ? `Enter an amount between ₹${min.toLocaleString('en-IN')} and ₹${max.toLocaleString('en-IN')}.`
          : field === 'annualRate'
            ? `Enter a rate between ${min}% and ${max}%.`
            : `Enter a tenure between ${min} and ${max} months.`;
    } else if (field === 'tenureMonths' && !Number.isInteger(value)) {
      errors[field] = 'Tenure must be a whole number of months.';
    }
  }
  return errors;
}

export function calculateEmi({ amount, annualRate, tenureMonths }) {
  const principal = Number(amount);
  const months = Number(tenureMonths);
  const monthlyRate = Number(annualRate) / 12 / 100;

  const emi =
    monthlyRate === 0
      ? principal / months
      : (principal * monthlyRate * (1 + monthlyRate) ** months) /
        ((1 + monthlyRate) ** months - 1);

  const totalPayable = emi * months;
  return {
    emi,
    totalInterest: totalPayable - principal,
    totalPayable,
  };
}

export const formatINR = (value) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);
