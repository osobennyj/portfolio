import { describe, expect, it } from "vitest";

import type { FundingOpportunity, VenueLeg } from "../model/spread";
import { rankByNetUsd, sizeOpportunity } from "./estimate-next-window-net";

const leg = (exchange: VenueLeg["exchange"], fundingApr: number): VenueLeg => ({
  exchange,
  symbol: "X",
  fundingRate: 0,
  fundingApr,
  fundingIntervalHours: 8,
  nextFundingTime: null,
  markPrice: 1,
  volume24hUsd: 1,
  openInterestUsd: 1,
});

const row = (asset: string, longApr: number, shortApr: number): FundingOpportunity => ({
  asset,
  longLeg: leg("bybit", longApr),
  shortLeg: leg("okx", shortApr),
  spreadApr: shortApr - longApr,
  minVolume24hUsd: 1,
  minOpenInterestUsd: 1,
});

describe("sizeOpportunity", () => {
  it("sizes by one leg", () => {
    const sized = sizeOpportunity(row("INIT", -62.2358, -21.9), 5_000);
    expect(sized.fundingUsd).toBeCloseTo(184.18, 1);
    expect(sized.feesUsd).toBeCloseTo(10.5, 2);
    expect(sized.netUsd).toBeCloseTo(173.68, 1);
  });

  it("ranks by net dollars", () => {
    const ranked = rankByNetUsd([row("LOW", 0, 0.1), row("HIGH", -10, 5)], 1_000);
    expect(ranked.map((item) => item.asset)).toEqual(["HIGH", "LOW"]);
    expect(ranked[1]!.netUsd).toBeLessThan(0);
  });
});
