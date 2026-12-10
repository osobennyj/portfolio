---
title: Funding Rate Radar
tagline: "Ranks funding spreads across four exchanges by net profit after fees."
description: "Compares perpetual funding rates across Binance, Bybit, OKX and Hyperliquid and ranks spreads by net profit after fees. Live public data, no API keys."
solves: "Comparing funding across four exchanges by hand takes too long."
decision: "It ranks by net USD after fees at my position size, not by raw APR."
status: live
tags: [Trading, DeFi]
stack: [TypeScript, Next.js]
role: Product, architecture, AI-assisted implementation
links:
  live: https://osobennyj.github.io/portfolio/demos/funding-rate-radar/
  github: https://github.com/osobennyj/portfolio/tree/master/projects/funding-rate-radar
cover:
  src: /projects/funding-rate-radar/cover-v3.png
  alt: Illustration of the Funding Rate Radar dashboard showing cross-exchange funding spreads and opportunities table
accent: teal
order: 5
date: 2026-11-25
---
## Problem

Funding arbitrage means going long on the exchange that pays less and short on the one that pays more. Symbols, funding intervals (1h, 4h, 8h) and fees differ between exchanges, and a large spread often disappears after fees. Existing screeners did not show the numbers I check before a trade.

## What it does

- Reads public APIs from Binance, Bybit, OKX and Hyperliquid (top 50 markets each) every 5 minutes. No API keys.
- Converts every rate to APR and ranks assets by net USD for the next funding window, after taker fees on both legs, at the position size you enter.
- Shows 7 days of funding history per asset and a net yield calculator with the formulas visible.
- A failed exchange is flagged and the others keep working.

## Decisions

- **Rank by net USD, not APR.** The highest APRs are usually thin markets.
- **Taker fees on both legs, entry and exit.** The conservative case, so the result is not flattered.
- **Runs in the browser, no backend.** History is limited to what the exchange APIs return.

## Architecture

```mermaid
flowchart LR
  subgraph Sources
    B[Binance] & Y[Bybit] & O[OKX] & H[Hyperliquid]
  end
  Sources --> A[One adapter per exchange]
  A --> N[Normalize to APR]
  N --> R[Rank by net USD]
  R --> UI[Dashboard]
```
