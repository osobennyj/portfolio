---
title: Discipline Calendar
tagline: "A trading journal that colors each day by one question: did I follow my plan?"
description: "Trading journal that colors each day by whether every trade followed the plan, with skipped-trade tracking, mood and notes. Demo on sample data."
solves: "Most journals track profit and loss, not my mistakes or the trades I skip."
decision: "Each day is green or red by plan, so I can see discipline turn into results."
status: demo
tags: [Trading]
stack: [TypeScript, Next.js, Supabase]
role: Product, design, AI-assisted implementation
links:
  live: https://osobennyj.github.io/portfolio/demos/discipline-calendar/
  github: https://github.com/osobennyj/portfolio/tree/master/projects/discipline-calendar
cover:
  src: /projects/discipline-calendar/cover-v3.png
  alt: Illustration of a calendar of green and red trading days with a selected day
accent: sky
featured: true
order: 2
date: 2026-11-26
---
## Problem

Trading journals track profit and loss, not the trader. A losing trade that followed the plan is fine. A winning trade that broke it is a warning. I wanted a calendar that records that difference.

## What it does

Each day gets one color:

- **Green:** every trade followed the plan, or it was a deliberate no-trade day.
- **Red:** at least one off-plan trade, tagged FOMO, revenge, overtrade, impulse or other.
- **Gray:** nothing logged.

A day holds trades (result and RR), skipped setups, mood, notes and screenshots. Monthly stats compare by-plan and off-plan trades.

## Decisions

- **The color ignores profit and loss.** It answers one question: was the plan followed?
- **Skipped trades are tracked,** with what they would have done.
- **The demo is editable.** You can add and delete trades and watch the stats change.

## Architecture

```mermaid
flowchart LR
  U[Calendar and day form] --> S[Journal API]
  S --> D[(Supabase: private version)]
  S --> L[(Browser storage: demo)]
  D & L --> M[Monthly metrics]
  M --> UI[Stats and calendar colors]
```

The same screens run on two backends. My private version signs in and stores data in Supabase. The public demo uses browser storage, so nothing leaves your device.
