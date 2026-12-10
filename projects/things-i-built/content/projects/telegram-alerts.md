---
title: Telegram Alerts
tagline: "Telegram bots that message me only when something needs me."
description: "Telegram alert bots for my automations: a send-only notifier for my grid bot and a job-listing parser. The demo shows sample messages, not a live bot."
solves: "Automations fail silently, and checking them by hand defeats the point."
decision: "Send-only alerts and one daily report, through a sender that cannot crash the bot or leak the token."
status: demo
tags: [Bots, Trading]
stack: [Python, Telegram Bot API]
role: Product, design, AI-assisted implementation
links:
  live: https://osobennyj.github.io/portfolio/demos/telegram-alerts/
cover:
  src: /projects/telegram-alerts/cover-v3.png
  alt: Illustration of Telegram alert messages in a chat, one of them a warning
accent: violet
featured: true
order: 4
date: 2026-12-01
---
## Problem

An automation that runs for days has to reach me. A bot that messages on every event gets muted, and then the one message that matters is missed. I wanted few messages, each one worth reading.

## What it does

- **Grid bot alerts.** Activated, daily report, exchange unreachable, stop triggered, price close to liquidation with a position open, hard stop finished. Warnings say what happens next or what I need to do by hand.
- **Job parser.** Every morning a scheduled routine collects new listings from Telegram channels and company career pages, drops those outside my region and language rules, ranks the rest in three levels and sends one digest with a reason, the terms and a link to the employer's own page.
- **The demo** shows both as sample Telegram chats in the real formats, with made-up numbers and companies.

## Decisions

- **Send-only.** The bot never reads incoming messages, so nothing sent to it can make it act.
- **A failed send never reaches the trading logic.** Attempts time out, and undelivered messages wait in a queue (the newest 50).
- **No flood.** At most 20 messages a minute, and the next message says how many were held back. One report a day.
- **The token stays out of messages.** It comes from the system keychain and is replaced with `***` in messages, errors and logs.
- **Tested against a local fake of the Telegram API,** with no Telegram library.

## Architecture

```mermaid
flowchart LR
  B[Bot logic] --> N[Notifier]
  N --> L[Local message log]
  N --> T[Telegram sendMessage]
  K[Keychain: token and chat id] --> T
  T --> M[My phone]
```
