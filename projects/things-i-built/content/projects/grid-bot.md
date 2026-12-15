---
title: Perpetual Grid Bot
tagline: "My own grid bot and its results: every closed grid, cycle by cycle, with real numbers shown a day late."
description: "Results of a grid trading bot I run with my own money: closed grids, completed cycles and profit per grid. Statistics only, shown a day late."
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

The bot places and re-places the orders. The demo is the public results page: real grids that have stopped, with the bot itself kept off this site.

- Counts grids in profit and completed cycles, one square per cycle.
- Shows each grid's result on the margin it used and on the margin set aside.
- Draws how a grid's profit built up cycle by cycle, then what closing the position cost.
- Lists every grid side by side.

I also keep a live panel on my own computer for the running grid, shown below as an illustration with random numbers.

## Decisions

- **Two denominators.** Margin in use is what was really tied up. Margin set aside is what I had to keep free. Both are shown, so a result is not flattered.
- **Closed grids only, a day late.** The page cannot be used to follow a position, and it has no button that trades.
- **Exit shown separately.** Closing the position often costs more than a cycle earns, so it gets its own bar.
- **Fees in, funding out.** Results are net of trading fees and do not include exchange funding. The page says so.

## Architecture

```mermaid
flowchart LR
  B[Grid bot] --> J[Closed grids only]
  J --> D[One day delay]
  D --> S[stats.json]
  S --> P[Public results page]
  P --> C[Cycles, totals, exit]
```
