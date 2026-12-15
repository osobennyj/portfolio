# Perpetual Grid Bot: public results page

A static page with the results of grids I run with my own money. It reads `stats.json`, which the bot publishes: closed grids only, a day late, percent and counts only.

**Statistics only.** No API keys, no exchange connection, no orders, no open positions.

## What it shows

- Grids in profit and completed cycles.
- Each grid's result on margin in use and on margin set aside.
- How a grid's profit built up cycle by cycle, and what closing the position cost.
- Every grid side by side.

## Files

- `index.html`: the page. No build step, no dependencies. It takes the colours and theme of the portfolio site.
- `stats.json`: a snapshot of the data. The page loads the live copy from https://gridbot-stats.vercel.app/stats.json first and falls back to this file.

## Limits

- Results are net of trading fees and do not include exchange funding or the gain or loss on a position that is still open.
- Not investment advice. Perpetual futures are leveraged and can lose the whole margin.
