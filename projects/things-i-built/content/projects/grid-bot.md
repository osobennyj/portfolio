---
title: Perpetual Grid Bot
tagline: "A grid strategy simulated on synthetic $XYZ prices: fills, fees, funding and liquidation risk."
description: "Grid trading simulator on synthetic $XYZ prices: fills, cycle PnL, fees, funding, stops and a worst-case estimate. No API keys, no real orders."
solves: "Placing and re-placing grid orders by hand is slow."
decision: "The bot places and re-places every order. I only set the range."
status: demo
tags: [Trading, DeFi]
stack: [Python]
role: Product, architecture, AI-assisted implementation
links:
  live: https://osobennyj.github.io/portfolio/demos/grid-bot/
  github: https://github.com/osobennyj/portfolio/tree/master/projects/perpetual-grid-bot
accent: amber
galleryTitle: Monitoring dashboards
gallery:
  - src: /projects/grid-bot/dashboard-live-v1.png
    alt: Illustration of the live grid panel with the grid state, net result, stop and liquidation levels and the latest events
    caption: "Live panel for the running grid: state, result, distance to the stop and liquidation level, every grid level with its resting order, latest events. Illustration with random numbers."
  - src: /projects/grid-bot/dashboard-public-v1.png
    alt: Illustration of the public results page with two grids, their realised result in percent and a history chart
    caption: "Results page for the history: realised result in percent, completed cycles and a chart per grid, shown a day late. Illustration with random numbers."
cover:
  src: /projects/grid-bot/cover-v3.png
  alt: Illustration of a grid bot price chart with buy and sell fills marked on the grid levels
featured: true
order: 1
date: 2026-11-26
---
## Problem

Running a grid by hand means choosing every level, leaving an order on each one and re-placing it after every fill. It is slow, and it is easy to miss a fill.

## What it does

The demo replays a synthetic price path and shows what my own grid bot does. The live bot is not part of this site.

- Places one resting limit order per level. A fill places the opposite order one level away and books the cycle.
- Shows realized and unrealized PnL, fees and funding side by side.
- Estimates the liquidation price and the worst-case loss if price leaves the range and never returns.
- Stop levels close the position and halt the grid. A slider replays the run fill by fill.

The real bot also has two dashboards, shown below as illustrations with random numbers: a live panel on my computer for the active grid and a public page with the history in percent.

## Decisions

- **Worst case next to PnL.** A grid looks good while price stays in range. The loss if it never returns is what the setup can cost.
- **Read-only and delayed.** The live panel has no button that trades, pauses or stops. The public page is a day late and shows only percent and counts.
- **Seeded prices.** The same seed gives the same run, so a result can be checked.
- **No UI or exchange code in the engine,** so it can be tested on its own.

## Architecture

```mermaid
flowchart LR
  P[Seeded price path] --> E[Grid engine]
  C[Range, levels, size, stops] --> E
  E --> F[Fills and cycles]
  E --> A[PnL, fees, funding]
  E --> R[Liquidation and worst case]
  F & A & R --> U[Canvas chart and replay]
```
