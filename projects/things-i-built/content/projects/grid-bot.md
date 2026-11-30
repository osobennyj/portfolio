---
title: Perpetual Grid Bot
tagline: "Simulates a grid strategy on a synthetic $XYZ perpetual and shows fills, fees, funding and liquidation risk."
description: "Grid trading simulator on synthetic $XYZ prices: fills, cycle PnL, fees, funding, stops and a worst-case estimate. No API keys, no real orders."
solves: "Placing and re-placing limit orders on every grid level by hand is slow, repetitive work."
decision: "Automate the whole process: the bot places every order and re-places it after each fill, so I only set the range."
status: demo
tags: [Trading, DeFi]
stack: [Python]
role: Product, architecture, AI-assisted implementation
links:
  live: https://osobennyj.github.io/portfolio/demos/grid-bot/
  github: https://github.com/osobennyj/portfolio/tree/master/projects/perpetual-grid-bot
accent: amber
cover:
  src: /projects/grid-bot/cover-v3.png
  alt: Illustration of a grid bot price chart with buy and sell fills marked on the grid levels
featured: true
order: 2
date: 2026-11-26
---

## Problem

A grid strategy looks simple on paper, but running it by hand means choosing every price level, leaving a limit order on each one and re-placing it after every fill. That is slow, repetitive work, and it is easy to miss a fill. I wanted a bot that does this and leaves me only the setup.

## What it does

The demo simulates what my own grid bot does. It places one resting limit order per level and replays a synthetic price path. The live bot is not part of this site:

- A buy fill places a sell one level up, a sell fill places a buy one level down. Each completed cycle books its gain.
- Realized and unrealized PnL, maker and taker fees, and funding are shown side by side.
- It estimates the liquidation price and the worst-case loss if price leaves the range and never returns.
- Stop-loss levels close the position and halt the grid.
- A replay slider steps through the run fill by fill.

## Decisions

- **Every fill is answered at once.** A buy fill immediately places the sell one level up and a sell fill places the buy one level down, so the grid never has a gap while price moves.
- **Worst case is shown by default.** Grid results look good while price stays in range. The one-way-move loss is what the setup can actually cost, so it sits next to the PnL.
- **Synthetic prices from a seed.** The same seed gives the same run, so a result can be reproduced and checked.
- **The engine has no UI or exchange code.** It can be tested on its own.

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
