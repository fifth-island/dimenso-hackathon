# Dimenso — Robotics Engineer Intern Hackathon (participant site)

A single-page, responsive Dimenso-branded website presenting the **participant brief** for the
Robotics Engineer Intern hackathon (egocentric glasses video + IMU → Unitree humanoid in sim).
Built in the same stack as the Dimenso decks (Vite + React + TS + Tailwind + shadcn/ui + framer-motion + lucide).

## Run it

```sh
npm i        # or: bun install   (deps already installed)
npm run dev   # open the printed localhost URL
```

`npm run build` produces a static site in `dist/` (deploy anywhere — S3/CloudFront, Vercel, Netlify…).

## What's on the page

Single scroll, sticky scrollspy nav:

Hero → Mission → The Data → Tasks → Download (dataset) → Challenge → Pipeline → Target robot → Scoring → Deliverables → Rules → Timeline → Submission → Footer.

Sections live in `src/components/sections/`; the page is assembled in `src/pages/Index.tsx`.
Shared pieces: `Nav.tsx` (sticky + IntersectionObserver scrollspy), `Section.tsx` (eyebrow/heading shell), `Reveal.tsx` (scroll-in animation).

## ⚠️ Scope — what is NOT here (by design)

The source brief (`HACKATHON_ROBOTICS_INTERN.md`) has three parts. This **public** site intentionally includes
only the participant-facing material:

- ✅ **Part A — Participant Brief** (mission, data, tasks, challenge, evaluation *pillars + weights*, deliverables, rules, target robot, submission).
- ✅ **Part C timeline** — shown as "guidance, not a rule."
- ❌ **Part B — Internal Evaluation Rubric** (score anchors, reviewer template, red/green flags) — *Dimenso only, do not publish.* Not in this site.
- ❌ Part C internal **prep checklist** — not in this site.

Only the §4 pillar **weights** (40/25/20/15) are shown — never Part B's scoring anchors.

## Editing event details, countdown & dataset links

Everything configurable lives in one file: **`src/config/event.ts`**.

- **Event details are set:** Jun 17, 2026 · 1:00–6:00 PM EDT · Dimenso AI HQ, 245 First Street, Cambridge MA · deadline 5:30 PM. The hero **countdown is live** (driven by `kickoffISO`).
- **Dataset links:** paste the real URLs into `dataset.fullUrl`, `dataset.readmeUrl`, and each `dataset.tasks[].url`. While a value is still a `{{...}}` placeholder, the Download section shows that item as **“released at kickoff.”**

## Hosting the dataset (do NOT put it on Vercel)

The `mentra-pull` dataset is **~1.7 GB** (task_01 ~503 MB · task_02 ~500 MB · task_03 ~366 MB · task_04 ~349 MB) — far too large for a Vercel deployment (size/bandwidth limits, repo bloat). Host it on object storage and link to it from `event.ts`:

- **Recommended: AWS S3 + CloudFront** (matches Dimenso infra). Upload **per-task zips** (+ an optional full zip); set `Content-Disposition: attachment` so links download cleanly.
- Per-task zips are ideal — candidates pick ONE task (~0.4–0.5 GB) instead of the full 1.7 GB.
- Drive / Hugging Face Datasets are fine alternatives.

## Assets

- Task frames: `public/tasks/task_0{1..4}_*.jpg` (copied from `dimenso-full-app/hackathon_assets/`). Referenced as `/tasks/...`.
- Brand: navy/orange theme + Ethnocentric/Manrope fonts (CDN, in `index.html`), with a `--dimenso-cyan` accent used to mark the data/perception "core."
