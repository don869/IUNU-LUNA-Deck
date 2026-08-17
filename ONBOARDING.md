# Onboarding — IUNU LUNA deck (via Claude Code)

The **IUNU LUNA "What It Does"** capability deck: a Vite + React slide app, built and edited
primarily through **Claude Code**, hosted on **Lovable** (which auto-publishes from GitHub).

- **GitHub repo:** https://github.com/Johniiird/claude-iunu-deck
- **Live deck:** published from Lovable — ask John for the current link.

## What you need
- A **GitHub account** (free). Ask John to add you as a **collaborator** on the repo above.
- **Claude Code** installed on your Mac.
- Git auth to push: an **SSH key** on your GitHub account, or **GitHub Desktop**. One-time.
- **Do you need Lovable?** No. To edit code and push, you only need GitHub + Claude Code —
  Lovable (on John's side) auto-syncs from GitHub and republishes. You'd only want a Lovable
  login to watch the live preview or edit visually.

## Get set up
```bash
git clone git@github.com:Johniiird/claude-iunu-deck.git
cd claude-iunu-deck
# then open Claude Code in this folder
```
Running it locally needs `bun install` && `bun run dev`. Heads-up: on some machines the JS
toolchain isn't reachable from the shell — if so, just push and let Lovable build/preview.

## How we collaborate (important)
The live deck builds from **`main`** and is in active use — **don't push experiments to `main`.**
- Work on a **branch:** `git checkout -b yourname/whatever`
- Push it: `git push -u origin yourname/whatever`
- Open a **PR** when ready so John can review + merge to `main`.
- Always `git pull` before you start — Lovable *also* commits to the repo when someone edits in its UI.
- Prefer **additive** work (new decks/slides = new files); that keeps merges painless.

## How the deck is built
- `src/components/slides/luna/`
  - `LunaSlides.tsx` — every slide component (`S01Cover` … appendix).
  - `lunaSlides.ts` — the **registry / slide order**. Add, remove, or reorder here.
  - `LunaSlide.tsx` — shared layout primitives (title, lead, cards, screenshot frame).
  - `AskLunaMock.tsx`, `SimulatorMock.tsx` — the interactive/clickable demos.
- `src/pages/NGMA.tsx` — the deck **engine** (keyboard nav, fullscreen, grid, PDF/PPTX export,
  the name/email gate). It's generic over a `slides` array — that's how a **second deck** gets
  its own route: new page + new slides registry + a route in `src/App.tsx`.
- `src/assets/luna/` and `src/assets/case-studies/` — images/screenshots. The mast timelapse
  lives at `public/mast-timelapse.mp4`.

## House rules (learned the hard way)
- **No em-dashes** (—). Use commas, colons, or periods.
- **No customer names** unless approved (the three case studies are approved).
- Case-study PDFs are rendered to page images (split with `pypdf`, rasterized with `sips` —
  there's no poppler/PIL/Quartz on the machine).
- macOS **blocks the shell from Desktop & Downloads.** Put any source files you want Claude to
  read in **`~/Documents/`** (e.g. `~/Documents/luna-deck-source/`).
- Don't commit secrets. `.env` is Lovable-managed (a Supabase *publishable* key only).

Questions → ping John, or share your Claude Code thread for context.
