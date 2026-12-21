import { describe, expect, it } from "vitest";

import { parseGrids } from "./grids";

const grid = (over: object) => ({
  asset: "MU",
  status: "stopped",
  completed_cycles: 3,
  realised_pct_of_margin: 1.5,
  ended_by: "take profit",
  ended: "2026-12-10",
  ...over,
});

describe("parseGrids", () => {
  it("keeps closed grids, newest first", () => {
    const grids = parseGrids({ grids: [grid({}), grid({ asset: "BTC", ended: "2026-12-16" })] });
    expect(grids.map((item) => item.asset)).toEqual(["BTC", "MU"]);
  });

  it("drops running and hidden grids", () => {
    expect(parseGrids({ grids: [grid({ status: "running" }), grid({ asset: "GOOGL" })] })).toEqual([]);
  });

  it("survives a broken file", () => {
    expect(parseGrids(null)).toEqual([]);
    expect(parseGrids({ grids: "nope" })).toEqual([]);
  });
});
