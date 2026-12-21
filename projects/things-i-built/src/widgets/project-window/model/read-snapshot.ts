import "server-only";

import fs from "node:fs";
import path from "node:path";

import { type ClosedGrid, parseGrids } from "./grids";

/** The copy of the statistics kept next to the demo page: shown first, then replaced by the live file in the browser. */
export function readGridSnapshot(): ClosedGrid[] {
  const file = path.join(process.cwd(), "..", "perpetual-grid-bot", "stats.json");
  return parseGrids(JSON.parse(fs.readFileSync(file, "utf8")));
}
