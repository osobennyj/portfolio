import { EXCHANGE_CATALOG } from "@/entities/exchange";
import type { ExchangeFetchStatus } from "../model/collect-snapshots";

export function ExchangeStatusBar({ statuses }: { statuses: ExchangeFetchStatus[] }) {
  if (!statuses.length) return null;
  return (
    <ul className="status" aria-label="Data sources">
      {statuses.map((status) => (
        <li key={status.exchange} title={status.error}>
          <strong>{EXCHANGE_CATALOG[status.exchange].label}</strong> {status.ok ? `${status.count} markets` : <span className="neg">offline</span>}
        </li>
      ))}
    </ul>
  );
}
