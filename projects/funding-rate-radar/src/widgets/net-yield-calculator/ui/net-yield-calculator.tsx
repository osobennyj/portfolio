"use client";

import { useMemo, useState } from "react";
import { EXCHANGE_CATALOG } from "@/entities/exchange";
import { formatApr, type FundingOpportunity } from "@/entities/funding-rate";
import { calculateNetYield } from "@/features/calculate-net-yield";
import { formatAbsUsd } from "@/shared/lib/format";

export function NetYieldCalculator({ opportunity }: { opportunity?: FundingOpportunity }) {
  const [legUsd, setLegUsd] = useState("5000");
  const [leverage, setLeverage] = useState("1");
  const [holdingDays, setHoldingDays] = useState("7");
  const [useMakerFees, setUseMakerFees] = useState(false);

  const result = useMemo(() => {
    if (!opportunity) return null;
    return calculateNetYield({
      legUsd: Number(legUsd) || 0,
      leverage: Number(leverage) || 1,
      holdingDays: Number(holdingDays) || 0,
      spreadApr: opportunity.spreadApr,
      longTakerFee: EXCHANGE_CATALOG[opportunity.longLeg.exchange].defaultTakerFee,
      shortTakerFee: EXCHANGE_CATALOG[opportunity.shortLeg.exchange].defaultTakerFee,
      useMakerFees,
    });
  }, [legUsd, leverage, holdingDays, opportunity, useMakerFees]);

  if (!result) return null;

  return (
    <section>
      <h2>Net yield calculator</h2>
      <div className="sh-card">
        <div className="calc">
          <label className="field">
            Size of each leg, USD
            <input className="field-input" value={legUsd} onChange={(event) => setLegUsd(event.target.value)} inputMode="decimal" />
          </label>
          <label className="field">
            Leverage
            <input className="field-input" value={leverage} onChange={(event) => setLeverage(event.target.value)} inputMode="decimal" />
          </label>
          <label className="field">
            Days held
            <input className="field-input" value={holdingDays} onChange={(event) => setHoldingDays(event.target.value)} inputMode="numeric" />
          </label>
        </div>
        <label className="check" style={{ marginTop: 8 }}>
          <input type="checkbox" checked={useMakerFees} onChange={(event) => setUseMakerFees(event.target.checked)} />
          Maker fees, assumed half of taker
        </label>
        <p style={{ margin: "14px 0", lineHeight: 1.25 }}>
          <span className={`d ${result.netPnlUsd < 0 ? "neg" : "pos"}`} style={{ display: "block", fontSize: 56 }}>
            <span className="s">{result.netPnlUsd < 0 ? "−" : "+"}</span>
            {formatAbsUsd(result.netPnlUsd)}
          </span>
          net, if today&apos;s spread holds
        </p>
        <dl className="pairs extra">
          <dt>Funding</dt>
          <dd>{formatAbsUsd(result.grossPnlUsd)}</dd>
          <dt>Fees, in and out</dt>
          <dd>{formatAbsUsd(result.feesUsd)}</dd>
          <dt>Net APR on one leg</dt>
          <dd>{formatApr(result.netApr)}</dd>
        </dl>
      </div>
    </section>
  );
}
