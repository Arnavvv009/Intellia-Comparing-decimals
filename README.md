# Intellia — Comparing Decimals (Grade 5, Decimals)

A full rebuild of the Intellia learning module — same UI/UX, layout, gamification
architecture, and hybrid audio-narration pipeline as your other modules —
retargeted to **Grade 5 Decimals: Comparing Decimals** (place value, comparing
digit-by-digit, ordering, trailing zeros, rounding, and relating decimals to
fractions).

Built by referencing your `Intellia-Bar-Graph-master.zip` again, as requested.

## Quick Start

```bash
npm install
npm run dev
```

## 🔧 Bug fix carried forward

The **"Begin Challenge Game!"** button in Simulate → Station D has **no disabled
logic at all** — same as your bar graph reference and the last two modules I
built. Simulate stays a free "explore and discover — no wrong answers!" space.

## 🖼️ Story images

Same approach as the Fractions module: I don't have a diffusion/raster
image-generation model available, so I hand-built 4 cartoon-style vector
illustrations (same purple/gold/coral palette) and **rasterized them to PNG at
the exact 1983×793 (20:8) dimensions** your reference uses, then wired them in
with `<img>` tags exactly like `StoryPhase.jsx` does in your reference:

- `public/assets/slide1-race-day-mixup.png`
- `public/assets/slide2-place-value-anatomy.png`
- `public/assets/slide3-comparing-step-by-step.png`
- `public/assets/slide4-ordering-real-world.png`

Original vector sources are kept in `public/assets/images/*.svg` if you want to
edit or regenerate them. Drop in AI-generated replacements at the same
filenames/dimensions any time — nothing else needs to change.

## A neat reuse: the 3D bar engine, unmodified

Unlike the Fractions module (which needed a new stacked-segment 3D component),
**Comparing Decimals maps perfectly onto your existing bar-graph engine** —
`BarGraph3D.jsx` and `GraphRotator.jsx` are copied over completely unmodified.
A decimal's 4 place-value digits (whole, tenths, hundredths, thousandths) are
just fed in as 4 "bars" with values 0–9, so the exact same drag-to-rotate 3D
component you already had works beautifully for place value comparison —
no new geometry code needed.

## Other changes carried forward from your reference
- **Free navigation**: top nav bar jumps to any phase at any time.
- **Auto badge on Reflect**: `full_journey` unlocks automatically on arrival.
- **Smarter audio generation**: `scripts/generate_audio.js` auto-pulls every
  question's text + both hints from `questionBank.js`, plus every dataset
  title from `decimalData.js` — 322 phrases total.
- **Dynamic question counts**: Play phase uses `questions.length || 10`
  everywhere instead of a hardcoded `10`.

## Audio Narration Setup (ElevenLabs)

Your ElevenLabs API key is already in `.env.local`. This sandbox still can't
reach `api.elevenlabs.io` (confirmed via a `403 host_not_allowed` /
`403 Forbidden` response), so `src/utils/audioMap.js` is an empty map for now.
On your own machine with internet access:

```bash
npm install
node scripts/generate_audio.js
```

This generates all 322 phrases as `.mp3` files in `public/assets/audio/` and
regenerates `audioMap.js`. Until then, the app narrates everything live via
ElevenLabs (or the browser's built-in speech synthesis as a fallback).

Run `node scripts/clean_audio.js` any time to delete orphaned `.mp3` files.

## What's the same as your other modules
- Phase architecture: Wonder → Story → Simulate → Play → Reflect
- Same `App.css` design system, reused as-is with zero additions
- Same gamification: XP, streak, hearts, hints, stars, 10 worlds, badges,
  localStorage persistence
- Same audio engine (`src/utils/audio.js`, `src/hooks/useAudio.js`)

## What's different (content)
- **Topic:** Comparing Decimals — Whole Number, Tenths, Hundredths,
  Thousandths place values; comparing digit-by-digit from the left; ordering;
  trailing zeros; rounding; relating decimals to fractions
- **Mascot:** Deci the Decimal Robot
- **Central hook:** the classic "3.45 vs 3.5" misconception (Mia thinks 3.45 >
  3.5 because "45 > 5") drives the Wonder phase, Story, and recurs throughout
  Play as a teaching moment
- **Simulate stations:** Place Value Spinner, Decimal Value Reader, Match the
  Place Value, Comparison Sandbox (same 4-station mechanics, retargeted
  content, reusing `BarGraph3D`/`GraphRotator` directly)
- **Play worlds:** 10 Decimal Worlds, 100 questions in
  `src/data/questionBank.js` — every question carries its own `values` array
  (1–4 decimal numbers) so Play always renders a live, accurate visual for
  that exact question. All comparisons, orderings, and roundings were
  cross-checked with an automated verification script before finalizing
  (zero errors found).
- **Data model:** `src/data/decimalData.js` — 4 place-value "parts" (Whole
  Number, Tenths, Hundredths, Thousandths) + 4 sample datasets (long jump
  3.452 m, rainfall 2.708 m, otter weight 4.637 kg, bamboo height 1.925 m),
  each with 3 boolean traits used by the Comparison Sandbox
