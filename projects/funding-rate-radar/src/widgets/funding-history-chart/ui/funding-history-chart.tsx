"use client";

import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { EXCHANGE_CATALOG } from "@/entities/exchange";
import { intervalRateToApr } from "@/entities/funding-rate";
import type { AssetHistorySeries } from "@/entities/funding-rate";

const COLORS: Record<string, string> = {
  binance: "#a35a00",
  bybit: "#ff5a3c",
  okx: "#1c6fa8",
  hyperliquid: "#0b5d3f",
};

export function FundingHistoryChart({ series }: { series: AssetHistorySeries[] }) {
  if (!series.length) {
    return (
      <p className="sh-card">
        History is loading or unavailable for this asset.
      </p>
    );
  }

  type ChartRow = { time: number } & Partial<Record<string, number>>;
  const byTime = new Map<number, ChartRow>();
  for (const { exchange, points } of series) {
    for (const point of points) {
      const row = byTime.get(point.time) ?? { time: point.time };
      row[exchange] = intervalRateToApr(point.fundingRate, defaultInterval(exchange)) * 100;
      byTime.set(point.time, row);
    }
  }

  const data = [...byTime.values()].sort((a, b) => a.time - b.time);

  return (
    <div className="chart">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
          <CartesianGrid stroke="#c9d8d0" />
          <XAxis
            dataKey="time"
            tickFormatter={(value) => new Date(value).toLocaleDateString()}
            stroke="#06291d"
            fontSize={13}
          />
          <YAxis tickFormatter={(value) => `${value.toFixed(2)}%`} stroke="#06291d" fontSize={13} width={58} />
          <Tooltip
            contentStyle={{ background: "#fff", border: "3px solid #06291d", borderRadius: 0 }}
            labelFormatter={(value) => new Date(Number(value)).toLocaleString()}
            formatter={(value, name) => {
              const num = typeof value === "number" ? value : Number(value);
              const key = String(name);
              const label = EXCHANGE_CATALOG[key as keyof typeof EXCHANGE_CATALOG]?.label ?? key;
              return [`${num.toFixed(3)}% APR`, label];
            }}
          />
          <Legend />
          {series.map(({ exchange }) => (
            <Line
              key={exchange}
              type="monotone"
              dataKey={exchange}
              name={EXCHANGE_CATALOG[exchange].label}
              stroke={COLORS[exchange]}
              dot={false}
              strokeWidth={3}
              connectNulls
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

function defaultInterval(exchange: string): number {
  return exchange === "hyperliquid" ? 1 : 8;
}