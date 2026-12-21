"use client";

import { useEffect, useState } from "react";

import { type ClosedGrid, gridColor, LIVE_STATS_URL, parseGrids } from "../model/grids";

const GAP = 0.22;
const SIDE = 1 - GAP;

/** One path per grid: a square for every completed cycle. */
function squares(grids: readonly ClosedGrid[], columns: number) {
  let index = 0;
  return grids.map((grid) => {
    let d = "";
    for (let i = 0; i < grid.cycles; i += 1, index += 1) {
      d += `M${index % columns} ${Math.floor(index / columns)}h${SIDE}v${SIDE}h-${SIDE}z`;
    }
    return { d, color: gridColor(grid.asset) };
  });
}

export function GridWindow({ initial }: { initial: ClosedGrid[] }) {
  const [grids, setGrids] = useState(initial);

  useEffect(() => {
    const controller = new AbortController();
    fetch(LIVE_STATS_URL, { cache: "no-store", signal: controller.signal })
      .then((response) => (response.ok ? response.json() : null))
      .then((raw) => {
        const live = parseGrids(raw);
        if (live.length > 0) setGrids(live);
      })
      .catch(() => {
        // Offline or blocked: the snapshot stays.
      });
    return () => controller.abort();
  }, []);

  const cycles = grids.reduce((total, grid) => total + grid.cycles, 0);
  const wins = grids.filter((grid) => grid.resultPct > 0).length;
  const columns = Math.max(18, Math.ceil(Math.sqrt(cycles * 1.6)));
  const rows = Math.max(1, Math.ceil(cycles / columns));
  const assets = [...new Set(grids.map((grid) => grid.asset))];
  const stopped = (asset: string) =>
    grids.filter((grid) => grid.asset === asset).every((grid) => grid.endedBy === "stop loss");

  return (
    <div className="text-ink bg-white p-5 lg:p-8">
      <div className="mb-5 flex flex-wrap gap-x-7 gap-y-3 lg:gap-x-14">
        <p className="leading-tight">
          <span className="display block text-[3.5rem] leading-[.95] font-stretch-96% lg:text-[4.75rem]">
            {wins}/{grids.length}
          </span>
          grids in profit
        </p>
        <p className="leading-tight">
          <span className="display block text-[3.5rem] leading-[.95] font-stretch-96% lg:text-[4.75rem]">{cycles}</span>
          completed cycles
        </p>
      </div>
      <svg
        viewBox={`0 0 ${columns - GAP} ${rows - GAP}`}
        role="img"
        aria-label={`${cycles} squares, one for each completed cycle, coloured by market`}
        className="block h-auto w-full"
      >
        {squares(grids, columns).map((path, index) => (
          <path key={index} d={path.d} fill={path.color} />
        ))}
      </svg>
      <ul className="mt-3.5 flex flex-wrap gap-x-5 gap-y-1 font-semibold">
        {assets.map((asset) => (
          <li key={asset} className="flex items-center gap-2">
            <span aria-hidden className="size-3.5" style={{ background: gridColor(asset) }} />
            {asset}
            {stopped(asset) ? ", hit the stop" : ""}
          </li>
        ))}
      </ul>
    </div>
  );
}
