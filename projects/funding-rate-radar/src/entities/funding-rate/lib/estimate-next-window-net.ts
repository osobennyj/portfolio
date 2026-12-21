import { EXCHANGE_CATALOG } from "@/entities/exchange";
import { calculateNetYield } from "@/features/calculate-net-yield";

import type { FundingOpportunity } from "../model/spread";

/** Public APIs rarely expose exact clocks; 8 hours is the common funding window. */
const NEXT_FUNDING_DAYS = 8 / 24;

export interface SizedOpportunity extends FundingOpportunity {
  fundingUsd: number;
  feesUsd: number;
  netUsd: number;
}

/** Funding for the next window minus taker fees in and out, with the same size on both legs. */
export function sizeOpportunity(opportunity: FundingOpportunity, legUsd: number): SizedOpportunity {
  const result = calculateNetYield({
    legUsd,
    leverage: 1,
    holdingDays: NEXT_FUNDING_DAYS,
    spreadApr: opportunity.spreadApr,
    longTakerFee: EXCHANGE_CATALOG[opportunity.longLeg.exchange].defaultTakerFee,
    shortTakerFee: EXCHANGE_CATALOG[opportunity.shortLeg.exchange].defaultTakerFee,
    useMakerFees: false,
  });
  return { ...opportunity, fundingUsd: result.grossPnlUsd, feesUsd: result.feesUsd, netUsd: result.netPnlUsd };
}

export function rankByNetUsd(opportunities: readonly FundingOpportunity[], legUsd: number): SizedOpportunity[] {
  return opportunities.map((item) => sizeOpportunity(item, legUsd)).sort((a, b) => b.netUsd - a.netUsd);
}
