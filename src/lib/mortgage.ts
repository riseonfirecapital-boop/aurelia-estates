/** Monthly instalment (EMI) for a loan, using the standard reducing-balance formula. */
export function monthlyEmi(principal: number, annualRatePct: number, years: number): number {
  const months = Math.round(years * 12);
  if (!(principal > 0) || months <= 0) return 0;
  const r = annualRatePct / 1200;
  if (r <= 0) return principal / months;
  const growth = Math.pow(1 + r, months);
  return (principal * r * growth) / (growth - 1);
}

export function loanSummary(
  price: number,
  downPaymentPct: number,
  annualRatePct: number,
  years: number,
) {
  const downPayment = (price * downPaymentPct) / 100;
  const principal = Math.max(price - downPayment, 0);
  const emi = monthlyEmi(principal, annualRatePct, years);
  const totalPayable = emi * Math.round(years * 12);
  return { downPayment, principal, emi, totalInterest: Math.max(totalPayable - principal, 0) };
}
