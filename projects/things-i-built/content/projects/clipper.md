---
title: Clipper
tagline: "Paste a YouTube link, get square clips for X: the best moments, subtitled, with a headline and three post drafts."
description: "A command-line tool that turns a long YouTube video into ready 1:1 clips for X. The demo is an illustration with an invented speaker, not a real video."
solves: "Posting clips from long videos means scrubbing for good moments, cutting, subtitling and writing copy by hand, for every single video."
decision: "Claude picks the moments, every subtitle is checked three times against the audio, and Claude runs on my subscription, not on paid API tokens."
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
order: 5
date: 2026-12-04
---

## Problem

A good clip from a long podcast or market video is worth posting on X, but making one by hand takes an hour: scrub through the video, find the moment, cut it, add subtitles, think of a headline, write the post. Most videos never get that hour. I wanted to hand over a link and get a handful of clips I would be happy to post.

## What it does

- **One command from link to clips.** `clipper run <link>` downloads the audio, transcribes it, picks the best moments, downloads only those pieces of video and renders square 1080 by 1080 clips.
- **Moments chosen by Claude.** Claude reads the whole transcript and scores each 20 to 60 second moment on heat, hook, a finished thought, emotion, standing alone and how much it makes people reply. Heat comes from the top YouTube comments and a short web brief on what is being talked about. The best 5 are kept, one per topic.
- **A headline and three post drafts per clip.** The headline is 2 to 6 words and shows for the first 3 seconds. The posts are under 280 characters and use cashtags, not hashtags.
- **Subtitles that are checked.** Each clip is heard three times. Words the versions disagree on go to a vote, and names and tickers get a final check.
- **A choice of focus.** The default looks for the hottest, most argued-about moments. A second focus looks for practical crypto tips people can use.
- **The demo.** An illustration of one clip and the steps behind it, with an invented speaker and quote. It does not use any real video.

## Decisions

- **Claude picks, the code checks.** Claude has to copy the start times and the strongest quote exactly from the transcript. The code then checks the quote against the text, so a made-up line does not get through.
- **Only what was said.** The prompt forbids invented facts, numbers and quotes. A headline has to be true to the clip.
- **Three listens, not one.** Speech recognition gets names and tickers wrong. Hearing each clip with two models and voting fixes most of it without paying for tokens.
- **The subscription, not the API.** Claude runs through Claude Code on my plan, and the API keys are removed from its environment, so it cannot spend tokens by accident. The paid API is only a fallback for picking moments, and every paid call is logged with its tokens and cost.
- **Download only what is used.** The tool first takes the audio, then only the few chosen seconds of video at 720p. Downloads and subtitle checks run at the same time.
- **Local first.** Transcription, the subtitle check and rendering run on my Mac.
- **Every step on its own.** Each stage is a separate command and keeps its files, so a failed step is rerun without paying for the earlier ones again. `find --next` gives the next 5 ideas from the same answer for free.

## Architecture

```mermaid
flowchart LR
  L[YouTube link] --> D[Download audio]
  D --> T[Transcribe on the Mac]
  D --> C[Comments and web brief]
  T --> F[Claude picks moments]
  C --> F
  F --> S[Download chosen pieces]
  F --> V[Check subtitles 3 times]
  S --> R[Render 1080x1080 clips]
  V --> R
  R --> P[Clips and post drafts]
```
