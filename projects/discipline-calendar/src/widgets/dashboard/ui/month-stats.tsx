import type { MonthlyMetrics } from "@/entities/record/model/metrics";

const signed = (value: number): string => `${value > 0 ? "+" : value < 0 ? "−" : ""}${Math.abs(value)}`;

const plural = (count: number, word: string): string => `${word}${count === 1 ? "" : "s"}`;

/** The three numbers above the calendar. */
export const MonthNumbers = ({ metrics }: { metrics: MonthlyMetrics }) => (
  <div className="sh-nums">
    <p>
      <span className="d">{Math.round(metrics.greenDaysPercent)}%</span>discipline
    </p>
    <p>
      <span className="d">{metrics.filledDays}</span>
      {plural(metrics.filledDays, "day")} tracked
    </p>
    <p>
      <span className="d">{metrics.greenStreak}</span>green streak
    </p>
  </div>
);

interface SideProps {
  title: string;
  trades: number;
  winrate: number;
  rr: number;
  tone: "green" | "red";
}

const Side = ({ title, trades, winrate, rr, tone }: SideProps) => (
  <article className="sh-card side">
    <h3>{title}</h3>
    {trades > 0 ? (
      <>
        <p>
          <span className="d">{Math.round(winrate)}%</span> of {trades} {plural(trades, "trade")} won
        </p>
        <div className="side__bar" aria-hidden>
          <span className={tone} style={{ width: `${winrate}%` }} />
        </div>
        <p>
          Average risk to reward <strong>{signed(rr)}</strong>
        </p>
      </>
    ) : (
      <p>No trades this month.</p>
    )}
  </article>
);

/** The question the journal exists for: do trades that follow the plan win more often? */
export const PlanComparison = ({ metrics }: { metrics: MonthlyMetrics }) => {
  const asset = (item: MonthlyMetrics["bestAsset"]): string => (item ? `${item.ticker}, ${signed(item.rr)} RR` : "No data");
  const skipped = metrics.skippedWins + metrics.skippedLosses;

  return (
    <section>
      <h2>Does the plan pay?</h2>
      <div className="sides">
        <Side title="On plan" trades={metrics.byPlanTrades} winrate={metrics.byPlanWinrate} rr={metrics.avgByPlanRr} tone="green" />
        <Side title="Off plan" trades={metrics.offPlanTrades} winrate={metrics.offPlanWinrate} rr={metrics.avgOffPlanRr} tone="red" />
      </div>
      <dl className="rows">
        <div>
          <dt>Skipped trades, won / lost on paper</dt>
          <dd>
            {metrics.skippedWins} / {metrics.skippedLosses}
          </dd>
        </div>
        <div>
          <dt>Result of the skipped trades</dt>
          <dd>{skipped > 0 ? `${signed(metrics.skippedTotalRr)} RR` : "No data"}</dd>
        </div>
        <div>
          <dt>Best asset</dt>
          <dd>{asset(metrics.bestAsset)}</dd>
        </div>
        <div>
          <dt>Worst asset</dt>
          <dd>{asset(metrics.worstAsset)}</dd>
        </div>
      </dl>
    </section>
  );
};
