const HOURS_PER_YEAR = 24 * 365;

/** Converts a per-interval funding rate (decimal) to simple annualized APR. */
export function intervalRateToApr(fundingRate: number, intervalHours: number): number {
  if (!Number.isFinite(fundingRate) || intervalHours <= 0) return 0;
  return fundingRate * (HOURS_PER_YEAR / intervalHours);
}

export function formatApr(apr: number, digits = 2): string {
  if (!Number.isFinite(apr)) return "—";
  const text = Math.abs(apr * 100).toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits });
  return `${apr < 0 ? "\u2212" : ""}${text}%`;
}

export function formatFundingRate(rate: number, digits = 4): string {
  if (!Number.isFinite(rate)) return "—";
  return `${rate < 0 ? "\u2212" : ""}${Math.abs(rate * 100).toFixed(digits)}%`;
}