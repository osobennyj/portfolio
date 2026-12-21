import { getDayStatus } from "@/entities/day/model/day-status";
import { formatDateKey } from "@/shared/lib/date";
import type { DayRecord } from "@/shared/types/trading";

interface DayCellProps {
  date: Date;
  dayRecord?: DayRecord;
  isSelected: boolean;
  onSelect: (dateKey: string) => void;
}

const STATUS_TEXT = { green: "on plan", red: "off plan", gray: "nothing logged" } as const;
const MAX_DOTS = 4;

export const DayCell = ({ date, dayRecord, isSelected, onSelect }: DayCellProps) => {
  const dateKey = formatDateKey(date);
  const status = getDayStatus(dayRecord);
  const trades = dayRecord?.trades.length ?? 0;
  const skipped = dayRecord?.skippedTrades.length ?? 0;
  const label = date.toLocaleDateString("en-US", { month: "long", day: "numeric" });
  // A filled dot is a trade, an empty one a skipped trade.
  const dots = [...Array<boolean>(trades).fill(true), ...Array<boolean>(skipped).fill(false)].slice(0, MAX_DOTS);

  return (
    <button
      type="button"
      className={`day day--${status}`}
      aria-pressed={isSelected}
      onClick={() => onSelect(dateKey)}
      aria-label={`${label}, ${STATUS_TEXT[status]}, trades: ${trades}, skipped: ${skipped}`}
    >
      <span className="day__top">
        {date.getDate()}
        {status === "gray" ? null : (
          <svg viewBox="0 0 12 12" aria-hidden>
            <path d={status === "green" ? "M1.5 6.5l3 3l6-7" : "M2 2l8 8M10 2l-8 8"} stroke="currentColor" strokeWidth="2.4" fill="none" />
          </svg>
        )}
      </span>
      <span className="day__dots" aria-hidden>
        {dots.map((filled, index) => (
          <i key={index} className={filled ? "filled" : ""} />
        ))}
      </span>
    </button>
  );
};
