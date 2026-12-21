import type { ReactNode } from "react";

import { cn } from "@/shared/lib";
import { FigureText } from "@/shared/ui";

/* Sample month from the demo: + every trade followed the plan, x at least one did not, . nothing logged. */
const MONTH = ".+xxx..++xx+..x+x++................";

export function CalendarWindow() {
  return (
    <div className="flex flex-wrap items-center gap-x-8 gap-y-5">
      <div
        role="img"
        aria-label="Sample month: 7 days on plan, 7 days off plan"
        className="grid max-w-85 flex-[1_1_16rem] grid-cols-7 gap-[5px]"
      >
        {[...MONTH].map((day, index) => (
          <span
            key={index}
            className={cn(
              "flex aspect-square items-center justify-center",
              day === "+" ? "bg-green text-white" : day === "x" ? "bg-tomato text-ink" : "bg-[#dce8e1]",
            )}
          >
            {day === "." ? null : (
              <svg
                viewBox="0 0 12 12"
                aria-hidden
                className="size-[45%]"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
              >
                <path d={day === "+" ? "M1.500 6.500l3 3l6-7" : "M2 2l8 8M10 2l-8 8"} />
              </svg>
            )}
          </span>
        ))}
      </div>
      <p className="flex-[1_1_9rem] leading-snug">
        <span className="display block text-[3.5rem] leading-none font-stretch-96%">50%</span>
        of days on plan in the sample month
      </p>
    </div>
  );
}

export function ClipperWindow() {
  return (
    <div className="flex flex-wrap items-end gap-x-4.5 gap-y-3">
      <div
        role="img"
        aria-label="Square clip with the headline: Nobody reads the fine print"
        className="bg-ink @container flex aspect-square flex-[0_1_15.625rem] items-center p-[5%] text-white"
      >
        <span className="display text-[19cqw] leading-[.94] uppercase font-stretch-78%">
          Nobody reads the <span className="text-lemon">fine</span> print
        </span>
      </div>
      <p className="max-w-50 flex-[1_1_9rem] leading-snug">
        The first 3 seconds of a clip. The video and its subtitles follow.
      </p>
    </div>
  );
}

function Message({
  title,
  time,
  warning,
  children,
}: {
  title: string;
  time: string;
  warning?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl rounded-tl-[4px] px-4 pt-3 pb-2.5 text-[1.0625rem] leading-snug",
        warning ? "bg-lemon" : "bg-white",
      )}
    >
      <strong className="block">{title}</strong>
      {children}
      <span className="mt-0.5 block text-right text-sm">{time}</span>
    </div>
  );
}

const REPORT = [
  ["cycles today", "9"],
  ["realised", "+2.71 USDT"],
  ["unrealised", "+0.18 USDT"],
  ["net since start", "+4.73 USDT"],
] as const;

export function TelegramWindow() {
  return (
    <div className="grid max-w-105 gap-2.5">
      <Message title="Warning" time="14:37" warning>
        Grid 1: no good read from the exchange for 300 seconds. Resting orders stay where they are.
      </Message>
      <Message title="Daily report" time="08:00">
        <dl className="mt-1.5 grid grid-cols-[1fr_auto] gap-x-4 gap-y-0.5">
          {REPORT.map(([term, value]) => (
            <div key={term} className="contents">
              <dt>{term}</dt>
              <dd className={cn("text-right font-semibold", value.startsWith("+") && "text-green")}>{value}</dd>
            </div>
          ))}
        </dl>
      </Message>
    </div>
  );
}

/* A dated snapshot, not a live figure: funding for the next 8 hours minus taker fees in and out, $5,000 on each leg. */
const RADAR = [
  { asset: "INIT", legs: "Long Bybit, short OKX", net: "+$174" },
  { asset: "KAT", legs: "Long OKX, short Bybit", net: "+$13" },
  { asset: "BTW", legs: "Long OKX, short Bybit", net: "−$2" },
] as const;

export function RadarWindow() {
  return (
    <div className="max-w-115 bg-white px-5 pt-2 pb-3">
      <ul>
        {RADAR.map((row) => (
          <li
            key={row.asset}
            className="flex items-baseline justify-between gap-3 border-[#d5e2db] py-2.5 not-first:border-t-2"
          >
            <span>
              <span className="display block text-[1.375rem] leading-tight font-stretch-96%">{row.asset}</span>
              <span className="block text-base">{row.legs}</span>
            </span>
            <span
              className={cn(
                "display text-[1.625rem] font-stretch-96%",
                row.net.startsWith("+") ? "text-green" : "text-loss",
              )}
            >
              <FigureText>{row.net}</FigureText>
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-0.5 text-base leading-snug">
        Net after fees for the next 8 hours, $5,000 a leg. Snapshot of 21 Dec 2026.
      </p>
    </div>
  );
}
