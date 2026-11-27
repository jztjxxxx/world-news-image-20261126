# The World in One Day — Thursday 26 November 2026

An entry for the [make.fun](https://make.fun/bounty/news-image-20261126) bounty **news-image-20261126**: sum up 26 November 2026's world news in a single 1024×1024 image.

[![news-image-20261126](https://make.fun/badge/news-image-20261126.svg)](https://make.fun/bounty/news-image-20261126)
[![rank](https://make.fun/badge/news-image-20261126/jztjxxxx/world-news-image-20261126/rank.svg)](https://make.fun/bounty/news-image-20261126)
[![reward](https://make.fun/badge/news-image-20261126/jztjxxxx/world-news-image-20261126/reward.svg)](https://make.fun/bounty/news-image-20261126)

## What's in the image

One newspaper-style front page carrying **48 stories from 10 regions**, all first reported on Thursday 26 November 2026:

- 15 illustrated, numbered story cards — Saudi defences down two Houthi missiles over Riyadh leads, followed by the US tariff proposal on 14 economies and the Cairo tanker fire that killed 31
- a world map whose numbered pins match the story cards
- 33 numbered one-line briefs, a stat strip, a UTC timeline, and a DATE CHECK box listing the older stories deliberately left out

Every illustration is an original flat drawing written as inline SVG in `poster.html` — no photographs and no AI-generated imagery.

## How it works

- `poster.html` — the front page: layout, text and all artwork in one file
- `render.mjs` — renders `poster.html` to `entry.png` (1024×1024) with headless Chromium via Playwright
- `entry.png` — the rendered poster the entry submits
- `main.ts` — the entry program: copies `entry.png` to `/output/entry.png`, byte for byte, offline, identical on every run

Run the entry the way the judges do:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Referral

Built with make.fun — referral code `7t04rwmb`.
