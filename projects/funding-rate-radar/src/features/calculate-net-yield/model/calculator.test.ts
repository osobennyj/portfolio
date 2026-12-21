import { describe, expect, it } from "vitest";
import { calculateNetYield } from "./calculator";

const base = {
  legUsd: 10_000,
  leverage: 2,
  holdingDays: 7,
  spreadApr: 0.12,
  longTakerFee: 0.0005,
  shortTakerFee: 0.0005,
  useMakerFees: false,
};

describe("calculateNetYield", () => {
  it("computes gross PnL from spread APR", () => {
    const result = calculateNetYield(base);
    expect(result.notionalUsd).toBe(20_000);
    expect(result.grossPnlUsd).toBeCloseTo(20_000 * 0.12 * (7 / 365), 0);
  });

  it("subtracts round-trip fees on both legs", () => {
    const result = calculateNetYield(base);
    expect(result.feesUsd).toBeCloseTo(20_000 * 2 * 0.001, 0);
    expect(result.netPnlUsd).toBeLessThan(result.grossPnlUsd);
  });

  it("halves fees in maker mode", () => {
    const taker = calculateNetYield(base).feesUsd;
    const maker = calculateNetYield({ ...base, useMakerFees: true }).feesUsd;
    expect(maker).toBeCloseTo(taker / 2, 0);
  });

  it("earns the spread on one leg, not on the sum of both", () => {
    // $5,000 long at -6223.58% APR and $5,000 short at -2190% APR for 8 hours, worked out leg by leg.
    const days = 8 / 24;
    const received = 5_000 * 62.2358 * (days / 365);
    const paid = 5_000 * 21.9 * (days / 365);
    const result = calculateNetYield({ ...base, legUsd: 5_000, leverage: 1, holdingDays: days, spreadApr: 40.3358, longTakerFee: 0.00055 });
    expect(result.grossPnlUsd).toBeCloseTo(received - paid, 1);
    expect(result.feesUsd).toBeCloseTo(10.5, 2);
  });

  it("handles zero capital", () => {
    const result = calculateNetYield({ ...base, legUsd: 0 });
    expect(result.netPnlUsd).toBe(0);
  });
});