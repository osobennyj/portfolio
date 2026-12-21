/** Closed grids from the bot's public statistics file. Percent and counts only. */
export interface ClosedGrid {
  asset: string;
  cycles: number;
  resultPct: number;
  endedBy: string;
}

export const LIVE_STATS_URL = "https://gridbot-stats.vercel.app/stats.json";

/** Tickers the owner chose not to show, even if the statistics file still contains them. Same list as in the demo page. */
const HIDDEN = new Set(["GOOGL"]);

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null;

/** Reads the statistics file defensively: anything unexpected is skipped instead of breaking the page. */
export function parseGrids(raw: unknown): ClosedGrid[] {
  if (!isRecord(raw) || !Array.isArray(raw.grids)) return [];
  return raw.grids
    .filter(isRecord)
    .filter((grid) => grid.status === "stopped" && !HIDDEN.has(String(grid.asset)))
    .map((grid) => ({
      asset: String(grid.asset),
      cycles: Number(grid.completed_cycles) || 0,
      resultPct: Number(grid.realised_pct_of_margin) || 0,
      endedBy: String(grid.ended_by ?? ""),
      ended: String(grid.ended ?? ""),
    }))
    .sort((a, b) => b.ended.localeCompare(a.ended))
    .map(({ asset, cycles, resultPct, endedBy }) => ({ asset, cycles, resultPct, endedBy }));
}

const KNOWN: Record<string, string> = { MU: "#1c6fa8", HYPE: "#0b5d3f", BTC: "#ff5a3c" };
const SPARE = ["#8a3ffc", "#a35a00", "#b0246e", "#06291d"];

export function gridColor(asset: string): string {
  const sum = [...asset].reduce((total, char) => total + char.charCodeAt(0), 0);
  return KNOWN[asset] ?? SPARE[sum % SPARE.length]!;
}
