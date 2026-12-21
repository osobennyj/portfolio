import { DayCell } from "@/entities/day/ui/day-cell";
import { formatDateKey, getMonthGridDates, getMonthLabel, getWeekdayLabels, isSameMonth } from "@/shared/lib/date";
import type { TradingJournal } from "@/shared/types/trading";

interface DisciplineCalendarProps {
  monthDate: Date;
  selectedDateKey: string;
  journal: TradingJournal;
  onSelectDate: (dateKey: string) => void;
  onPreviousMonth: () => void;
  onNextMonth: () => void;
}

export const DisciplineCalendar = ({
  monthDate,
  selectedDateKey,
  journal,
  onSelectDate,
  onPreviousMonth,
  onNextMonth,
}: DisciplineCalendarProps) => {
  const dates = getMonthGridDates(monthDate);
  // A sixth week that belongs entirely to the next month is left out.
  const visible = dates.slice(35).some((date) => isSameMonth(date, monthDate)) ? dates : dates.slice(0, 35);

  return (
    <section className="calendar" aria-label="Calendar">
      <header className="calendar__header">
        <h2 aria-live="polite">{getMonthLabel(monthDate)}</h2>
        <div>
          <button type="button" className="sh-btn" aria-label="Previous month" onClick={onPreviousMonth}>
            <svg viewBox="0 0 20 20" aria-hidden>
              <path d="M12.5 3.5L6 10l6.5 6.5" fill="none" stroke="currentColor" strokeWidth="3" />
            </svg>
          </button>
          <button type="button" className="sh-btn" aria-label="Next month" onClick={onNextMonth}>
            <svg viewBox="0 0 20 20" aria-hidden>
              <path d="M7.5 3.5L14 10l-6.5 6.5" fill="none" stroke="currentColor" strokeWidth="3" />
            </svg>
          </button>
        </div>
      </header>

      <div className="calendar__grid">
        {getWeekdayLabels().map((weekday) => (
          <span key={weekday} className="calendar__weekday">
            {weekday}
          </span>
        ))}
        {visible.map((date) => {
          const dateKey = formatDateKey(date);
          return isSameMonth(date, monthDate) ? (
            <DayCell
              key={dateKey}
              date={date}
              dayRecord={journal[dateKey]}
              isSelected={selectedDateKey === dateKey}
              onSelect={onSelectDate}
            />
          ) : (
            <span key={dateKey} />
          );
        })}
      </div>

      <ul className="calendar__legend">
        <li>
          <i className="square green" /> On plan
        </li>
        <li>
          <i className="square red" /> Off plan
        </li>
        <li>
          <i className="dot filled" /> Trade
        </li>
        <li>
          <i className="dot" /> Skipped trade
        </li>
      </ul>
    </section>
  );
};
