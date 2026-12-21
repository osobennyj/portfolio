"use client";

import { EXCHANGE_CATALOG } from "@/entities/exchange";
import type { OpportunityFilters } from "@/features/filter-opportunities";
import { EXCHANGE_IDS, type ExchangeId } from "@/shared/api";

export const LEG_SIZES = [1_000, 5_000, 10_000] as const;

interface OpportunityFiltersPanelProps {
  filters: OpportunityFilters;
  onChange: (next: OpportunityFilters) => void;
  legUsd: number;
  onLegChange: (next: number) => void;
}

export function OpportunityFiltersPanel({ filters, onChange, legUsd, onLegChange }: OpportunityFiltersPanelProps) {
  return (
    <section aria-label="Settings">
      <div className="controls">
        <div>
          <p className="label" id="leg-size">
            Size of each leg
          </p>
          <div className="sh-seg" role="group" aria-labelledby="leg-size">
            {LEG_SIZES.map((size) => (
              <button key={size} type="button" className="sh-btn" aria-pressed={legUsd === size} onClick={() => onLegChange(size)}>
                ${size.toLocaleString("en-US")}
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="label" id="exchanges">
            Exchanges for both legs
          </p>
          <div className="chips" role="group" aria-labelledby="exchanges">
            {EXCHANGE_IDS.map((id) => (
              <button
                key={id}
                type="button"
                className="sh-btn"
                aria-pressed={filters.exchanges.includes(id)}
                onClick={() => toggleExchange(filters, id, onChange)}
              >
                <svg viewBox="0 0 12 12" aria-hidden>
                  <path d="M1.5 6.5l3 3l6-7" stroke="currentColor" strokeWidth="2.4" fill="none" />
                </svg>
                {EXCHANGE_CATALOG[id].label}
              </button>
            ))}
          </div>
        </div>
      </div>
      <details className="more">
        <summary>Search and more filters</summary>
        <div>
          <label>
            Asset
            <input
              className="field-input"
              value={filters.query}
              onChange={(event) => onChange({ ...filters, query: event.target.value })}
              placeholder="BTC"
              autoComplete="off"
            />
          </label>
          <label>
            Min spread APR, %
            <input
              className="field-input"
              type="number"
              min={0}
              step="1"
              value={Math.round(filters.minSpreadApr * 10_000) / 100}
              onChange={(event) => onChange({ ...filters, minSpreadApr: Number(event.target.value) / 100 || 0 })}
            />
          </label>
          <label>
            Min 24h volume, USD
            <input
              className="field-input"
              type="number"
              min={0}
              step="1000000"
              value={filters.minVolumeUsd}
              onChange={(event) => onChange({ ...filters, minVolumeUsd: Number(event.target.value) || 0 })}
            />
          </label>
        </div>
      </details>
    </section>
  );
}

/** At least two exchanges stay on: a spread needs two legs. */
function toggleExchange(filters: OpportunityFilters, id: ExchangeId, onChange: (next: OpportunityFilters) => void) {
  const set = new Set(filters.exchanges);
  if (set.has(id)) {
    if (set.size <= 2) return;
    set.delete(id);
  } else {
    set.add(id);
  }
  onChange({ ...filters, exchanges: [...set] });
}
