# Cronos × IUNU — LUNA AI Grower Activation deck

A private, branded slide deck presenting IUNU's LUNA AI grower-activation system
to **Cronos**. Built on the IUNU deck framework (Vite + React + TanStack Query +
Tailwind + shadcn/ui), adapted from an internal IUNU presentation template.

It runs **fully standalone** — no external backend is required to view it.

## Routes

| Path | Deck |
| --- | --- |
| `/` , `/cronos` | Cronos × IUNU · LUNA AI Grower Activation (24 slides) |

## Viewer experience

- Branded **name + email gate** (`DeckGate`) before the deck opens. It is
  client-side only — it stores the viewer locally and grants access. There is no
  block-list or view logging until a Supabase project is connected (see below).
- Keyboard nav (`←/→/space`), fullscreen (`F`), grid view (`G`), thumbnail rail.
- PDF / PPTX export (shown for `@iunu.com` viewers).
- The viewer's email + "Confidential" are watermarked on every slide.

## Fill in the Cronos specifics

The IUNU capability narrative (LUNA image→decision, germination, growth, issue
detection, forecasting, traceability, 90-day plan, etc.) is ready as-is. The
**account-specific facts** are marked as `[...]` placeholders and should be
replaced before sharing — all in `src/components/slides/mucci/MucciSlides.tsx`:

- **S01 Cover** — `[Location]` (confidential line).
- **S03 Context** — `[Grower / operator profile]`, `[varieties]`, and the five
  fact tiles: `[Location]`, `[Size]`, `[Date]`, `[Capacity]` ×2.
- **S04 Route to Market** — confirm the "grows for Mucci Farms' Naked Leaf brand"
  line applies to Cronos.
- **S09 Network** — `[DATE]` / `[NAME]` for the connectivity owner.
- Confirm the deck's **two-bay pilot** framing matches the Cronos engagement
  scope (S05, S18).

## What was changed from the source template

- Reduced to a single Cronos deck; all other customers' decks/assets removed.
- Client name rebranded to **Cronos**; account-specific facts placeholdered.
- Gate + view tracking made backend-free (no dependency on the source project's
  Supabase / `check-viewer` edge function). `.env` holds placeholders only.
- Assets stripped to only what this deck renders.

## Local development

Requires Bun (or Node + npm). From the project root:

```sh
bun install
bun run dev      # http://localhost:5173
bun run build    # production build → dist/
```

## Getting it into Lovable + publishing

1. Create a **new** Lovable project and connect it to a **new GitHub repo**.
2. Push this code to that repo (see setup instructions from Claude, or the git
   remote steps below).
3. In Lovable, **Share → Publish** to get the shareable link.
4. (Optional) Connect a Supabase project in Lovable to re-enable the viewer
   block-list + per-slide view logging via the `check-viewer` edge function.
