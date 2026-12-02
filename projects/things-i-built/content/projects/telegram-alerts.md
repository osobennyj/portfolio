---
title: Telegram Alerts
tagline: "Bots that message me only when something needs me: grid bot alerts and a job-listing parser."
description: "Telegram alert bots for my automations: a send-only notifier for my grid bot and a job-listing parser. The demo shows sample messages, not a live bot."
solves: "Automations that run for days fail silently, and checking them by hand all day defeats the point of automating."
decision: "Send-only Telegram alerts and one daily report, through a sender that cannot crash the bot, flood the chat or leak the token."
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

An automation that runs for days needs a way to reach me. Checking a dashboard every hour defeats the point of automating. A bot that messages on every event gets muted within a day, and then the one message that matters is missed. I wanted few messages, each one worth reading.

## What it does

- **Grid bot alerts.** My own grid bot posts to one private Telegram chat: the grid was activated, a daily report at a set hour, the exchange cannot be reached, a stop was triggered, the price is close to the liquidation level while a position is still open, a hard stop finished. Most warnings say what happens next or what I need to do by hand.
- **Job parser.** A second bot runs every morning as a scheduled routine. It collects new listings from Telegram channels and company career pages, drops the ones that break my region and language rules, ranks the rest in three levels (fits, good option, worth a look) and sends one digest with a short reason, the terms and a link to the employer's own page. A saved list of seen listings stops repeats, and a failed source is named at the bottom of the digest.
- **The demo.** Two sample Telegram chats: a few days of the grid bot with its daily reports and one warning, and a morning digest from the job parser. Both follow the formats the real bots send, with made-up numbers, companies and shortened reports.

## Decisions

- **Send-only.** The bot only calls `sendMessage` and never reads what anyone writes to it, so a message sent to the bot cannot make it do anything.
- **A failed message never changes a decision.** A failed send cannot raise an error into the trading logic, and every attempt gives up after a short timeout. Undelivered messages wait in a queue (the newest 50) and go out in order before the next one. Every message is also written to a local log.
- **No flood.** At most 20 messages a minute. Extra ones are logged, and the next message says how many were held back.
- **One report a day.** The date of the last report is stored, so a restart does not send it twice.
- **The token stays out of messages.** The bot token and chat id are read from the system keychain, and the token is replaced with `***` in every message, error and log line.
- **Tested without the real Telegram.** The real sending code runs against a small local server that answers like the Telegram API, so the real HTTP code is tested, not a stub. The tests cover timeouts, a server that is down, the flood limit, the token never showing up in errors, and a dead Telegram never stopping a stop order.
- **No Telegram library.** Messages go out as plain HTTPS requests from the Python standard library.

## Architecture

```mermaid
flowchart LR
  B[Bot logic] --> N[Notifier]
  N --> L[Local message log]
  N --> T[Telegram sendMessage]
  K[Keychain: token and chat id] --> T
  T --> M[My phone]
```
