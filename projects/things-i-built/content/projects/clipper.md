---
title: Clipper
tagline: "Paste a YouTube link, get square clips for X with subtitles and post drafts."
description: "A command-line tool that turns a long YouTube video into ready 1:1 clips for X. The demo is an illustration with an invented speaker, not a real video."
solves: "Cutting, subtitling and writing copy for every video by hand is slow."
decision: "Claude picks the moments and every subtitle is checked three times against the audio."
status: demo
tags: [AI, Bots]
stack: [Python, yt-dlp, mlx-whisper, ffmpeg, Claude]
role: Product, design, AI-assisted implementation
links:
  live: https://osobennyj.github.io/portfolio/demos/clipper/
cover:
  src: /projects/clipper/cover-v3.png
  alt: Illustration of a long video timeline with five highlighted moments and a square clip frame
accent: amber
featured: true
order: 3
date: 2026-12-04
---
## Problem

A good clip from a long video takes about an hour by hand: find the moment, cut it, add subtitles, write a headline and a post. Most videos never get that hour.

## What it does

- `clipper run <link>` turns a YouTube link into square 1080 by 1080 clips for X.
- Claude reads the transcript and scores moments of 20 to 60 seconds on heat (from the top comments and a short web brief), hook, a finished thought, emotion, standing alone and reply bait. The best 5 stay, one per topic.
- Each clip gets a 2 to 6 word headline for the first 3 seconds and three post drafts.
- Subtitles are checked three times against the audio.

## Decisions

- **Claude picks, the code checks.** Times and the key quote are copied from the transcript, and the quote is checked against the text. The prompt forbids invented facts.
- **Three listens, two models, a majority vote.** Names and tickers get a last check by Claude.
- **My subscription, not the API.** Claude runs through Claude Code with API keys removed. The paid API is only a fallback for picking moments, and every paid call is logged with its cost.
- **One command per step.** Each step keeps its files, so a failed step does not redo the earlier ones.

## Architecture

```mermaid
flowchart LR
  L[YouTube link] --> T[Transcribe on the Mac]
  L --> C[Comments and web brief]
  T --> F[Claude picks moments]
  C --> F
  F --> S[Download chosen pieces]
  F --> V[Check subtitles 3 times]
  S --> R[Render clips and posts]
  V --> R
```
