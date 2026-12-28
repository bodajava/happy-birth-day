# MONIKA — Issue No. 18 (31.12 Edition)

A bespoke 18th birthday editorial zine built for **Monika** (turning 18 on December 31st), blending the **Risograph Press** design system (`#f4eddc` uncoated paper, `#1d3aa8` riso blue, `#ff7ab8` fluorescent pink + `.dark` Night Print mode) with **Liquid Glass** refraction surfaces (`glass-toolbar`, `LiquidGlass`, `ScrollSplitCard`), **GSAP + ScrollTrigger**, **Anime.js v4**, **Lenis**, tactile click SFX, and a gentle Italian birthday serenade (**"Tanti Auguri a Te"**).

## Highlights
- **Liquid Glass Floating Toolbar** (`src/components/glass-toolbar.tsx`, `src/components/liquid-glass.tsx`) with sliding selection lens, scroll-edge blur, music toggle, confetti burst, and Paper/Night Print mode switch.
- **3D ScrollSplitCard Hero** (`src/components/scroll-split-card.tsx`) splitting Monika's cover spread into three 3D-flipping chapters (`31.12` · `18` · `#05 Jude Bellingham`).
- **Two-Ink Risograph Portrait Archive** featuring Monika's portraits with a live `Natural Color` / `Riso Two-Ink Duotone` toggle and Liquid Glass lightbox.
- **Jude Bellingham #5 Special Tribute** with photo switcher and interactive Anime.js arms-wide Belligol celebration.
- **Friends' Wishes Wall (Open Guestbook)** supporting English & Italiano, instant local persistence, and one-click shareable URL (`#wishes=...`) + JSON export.
- **Tactile Click SFX & Italian Birthday Song** (`public/audio/tanti-auguri-italiana.mp3` + Web Audio API click/chime engine in `src/lib/sound.ts`).

## Development
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
```

## Deploy to Vercel
- **Via Vercel Dashboard:** Import `bodajava/happy-birth-day` on [vercel.com/new](https://vercel.com/new) — `vercel.json` is preconfigured for Vite (`npm run build` → `dist`, SPA rewrites, audio byte-range headers, and immutable asset caching).
- **Via Vercel CLI:**
```bash
vercel --prod
```

## Customizing Content
- Edit the featured letter and baked-in friends' messages in `src/data/messages.ts`.
- Edit traits, portrait captions, and wish-jar notes in `src/data/monika.ts`.
