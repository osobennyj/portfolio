"use client";

import Link from "next/link";
import { useMemo } from "react";
import { exchangeLabel } from "@/entities/exchange";
import { buildOpportunity, formatApr, formatFundingRate, groupSnapshotsByAsset, type VenueLeg } from "@/entities/funding-rate";
import { useAssetHistory } from "@/widgets/asset-history";
import { FundingHistoryChart } from "@/widgets/funding-history-chart";
import { useFundingSnapshots } from "@/widgets/funding-snapshots";
import { NetYieldCalculator } from "@/widgets/net-yield-calculator";

export function AssetDetailsView({ asset }: { asset: string }) {
  const normalized = asset.toUpperCase();
  const { data, isLoading } = useFundingSnapshots();
  const snapshots = useMemo(() => data?.snapshots ?? [], [data?.snapshots]);

  const opportunity = useMemo(
    () => buildOpportunity(normalized, groupSnapshotsByAsset(snapshots).get(normalized) ?? []),
    [snapshots, normalized],
  );
  const { series, isLoading: historyLoading } = useAssetHistory(normalized, snapshots);

  return (
    <>
      <section className="sh-head tomato">
        <h1>{normalized}</h1>
        <div>
          <p className="sh-tag live">
            <b>Live</b>
            <span>public exchange data</span>
          </p>
          <p>
            {opportunity ? `Spread across exchanges: ${formatApr(opportunity.spreadApr)} APR. ` : null}
            <Link href="/">Back to all markets</Link>
          </p>
        </div>
      </section>

      <div className="sh-main">
        {isLoading ? <p className="sh-card">Loading live funding…</p> : null}
        {!isLoading && !opportunity ? (
          <p className="sh-card">At least two exchanges must be online for this market to compute a spread.</p>
        ) : null}
        {opportunity ? (
          <div className="two">
            <VenueCard title="Long leg, lower funding" leg={opportunity.longLeg} />
            <VenueCard title="Short leg, higher funding" leg={opportunity.shortLeg} />
          </div>
        ) : null}

        <section>
          <h2>Funding APR, last 7 days</h2>
          {historyLoading ? <p className="sh-card">Loading history…</p> : <FundingHistoryChart series={series} />}
        </section>

        <NetYieldCalculator opportunity={opportunity ?? undefined} />
        <p className="sh-note">Rates are indicative and change every funding window. Not investment advice.</p>
      </div>
    </>
  );
}

function VenueCard({ title, leg }: { title: string; leg: VenueLeg }) {
  return (
    <section className="sh-card">
      <h3>{exchangeLabel(leg.exchange)}</h3>
      <dl className="pairs">
        <dt>{title}</dt>
        <dd>{formatApr(leg.fundingApr)} APR</dd>
        <dt>Rate per interval</dt>
        <dd>{formatFundingRate(leg.fundingRate)}</dd>
        <dt>Mark price</dt>
        <dd>${leg.markPrice.toLocaleString("en-US")}</dd>
      </dl>
    </section>
  );
}
