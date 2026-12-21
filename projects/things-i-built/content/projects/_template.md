---
# Copy to content/projects/<slug>.md (kebab-case). Files starting with "_" are ignored.
# The frontmatter is validated at build time (src/entities/project/model/schema.ts).
title: My Project
tagline: One line — the problem and how this project solves it (10–140 chars).
description: Meta description for search engines and link previews (30–220 chars).
status: in-progress # live | beta | in-progress
tags: [Research] # 1–3 of: Research, Trading, Bots, AI, DeFi
stack: [TypeScript, Next.js] # 2–6 items
links:
  live: https://example.com # optional
  github: https://github.com/osobennyj/my-project # optional
pack: white # lemon | white | pink | sky | tomato (colour of the pack and the pages)
label: sample data # shown under Live or Demo on the shelf (max 30 chars)
contains: sample data, stored only in your browser # the honest line on the label (max 90 chars)
featured: true # show on the home page
order: 10 # lower = earlier
date: 2026-11-25
---

## Problem

## Solution

## Architecture

```mermaid
flowchart LR
  A[Input] --> B[Processing] --> C[Output]
```

## Key decisions & trade-offs

## Results
