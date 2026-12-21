"use client";

import { useMemo, useState } from "react";
import { groupSnapshotsByAsset, rankByNetUsd, rankOpportunities } from "@/entities/funding-rate";
import { defaultFilters, filterOpportunities } from "@/features/filter-opportunities";
import { SNAPSHOT_REFRESH_MS } from "@/shared/config";
import { ExchangeStatusBar, useFundingSnapshots } from "@/widgets/funding-snapshots";
import { OpportunitiesTable } from "@/widgets/opportunities-table";
import { OpportunityFiltersPanel } from "@/widgets/opportunity-filters";

const INITIAL_ROWS = 10;

export function DashboardView() {
  const { data, isLoading, isFetching, dataUpdatedAt, error } = useFundingSnapshots();
  const [filters, setFilters] = useState(defaultFilters);
  const [legUsd, setLegUsd] = useState(5_000);
  const [showAll, setShowAll] = useState(false);

  const rows = useMemo(() => {
    // Exchanges are filtered before pairing, so switching one off finds the best pair among the rest.
    const snapshots = (data?.snapshots ?? []).filter((item) => filters.exchanges.includes(item.exchange));
    return rankByNetUsd(filterOpportunities(rankOpportunities(groupSnapshotsByAsset(snapshots)), filters), legUsd);
  }, [data?.snapshots, filters, legUsd]);

  const paying = rows.filter((row) => row.netUsd > 0).length;
  const minutes = SNAPSHOT_REFRESH_MS / 60_000;

  return (
    <>
      <section className="sh-head tomato">
        <h1>
          <span>Funding</span> <span>Rate Radar</span>
        </h1>
        <div>
          <p className="sh-tag live">
            <b>Live</b>
            <span>public exchange data</span>
          </p>
          <p>
            Compares perpetual funding rates across four exchanges and ranks the spreads by net profit after fees at the
            position size you set.
          </p>
        </div>
      </section>

      <div className="sh-main">
        <OpportunityFiltersPanel filters={filters} onChange={setFilters} legUsd={legUsd} onLegChange={setLegUsd} />

        <section aria-labelledby="spreads-title">
          <div className="list-head">
            <h2 id="spreads-title">Net profit, next 8 hours</h2>
            <p aria-live="polite">
              {isLoading ? "Loading four exchanges…" : `${paying} of ${rows.length} markets cover their fees.`}
            </p>
          </div>

          {error ? (
            <p className="sh-card" role="alert">
              The market data did not load: {(error as Error).message}. Reload the page to try again.
            </p>
          ) : null}

          {!isLoading && !error && rows.length === 0 ? (
            <p className="sh-card">
              {data?.snapshots.length
                ? "No market matches these filters. Lower the minimum spread or volume."
                : "The exchanges did not answer. Your network may block them. Reload the page to try again."}
            </p>
          ) : null}

          {rows.length > 0 ? <OpportunitiesTable rows={showAll ? rows : rows.slice(0, INITIAL_ROWS)} /> : null}

          {rows.length > INITIAL_ROWS ? (
            <button type="button" className="sh-btn ink show" onClick={() => setShowAll((value) => !value)}>
              {showAll ? `Show the top ${INITIAL_ROWS}` : `Show all ${rows.length}`}
            </button>
          ) : null}
        </section>

        <section className="tip">
          <h3>Read big spreads twice</h3>
          <p>
            Very high spread APRs usually mean thin liquidity on one leg. Execution, basis risk, borrow costs and exchange
            outages are not modeled beyond the taker fees shown.
          </p>
        </section>

        <ExchangeStatusBar statuses={data?.statuses ?? []} />

        <p className="sh-note">
          Live data from public exchange APIs, refreshed every {minutes} minutes. No API keys, no orders. The same size goes
          on both legs, and rates are assumed to hold for 8 hours. Not investment advice.
          {isFetching ? " Refreshing…" : dataUpdatedAt ? ` Updated ${new Date(dataUpdatedAt).toLocaleTimeString()}.` : null}
        </p>
      </div>
    </>
  );
}
