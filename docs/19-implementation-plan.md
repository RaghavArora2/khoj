# Implementation Plan

Build in the order below. Keep the app runnable after each phase.

---

## Phase 1 — Product discovery (this repo's first commit of substance)

- [x] Challenge the idea (feature vs company; Unbxd/Algolia/Shopify)
- [x] Narrow wedge: articulation gap + vernacular + insights
- [x] Write `/docs`
- [x] Scaffold repo so `npm run dev` works

## Phase 2 — Foundation

- [x] Next.js + TypeScript + Tailwind + Montserrat
- [x] Env example, Docker Compose Mongo
- [x] Mongoose models and connection
- [x] Service shells with real (not TODO) structure
- [x] Health route
- [x] Catalog seed generator (~5k)

## Phase 3 — Core intelligence

- [x] `AiProvider` + OpenAI
- [x] `IntentService` + cache
- [x] Keyword search
- [x] Vector store + embeddings on seed
- [x] Hybrid retrieve + `RankingService`
- [x] `POST /api/search` both modes
- [x] Analytics write path

## Phase 4 — Product surfaces

- [x] Ghar homepage
- [x] Search UI + interpretation banner
- [x] Results grid
- [x] PDP
- [x] Cart
- [x] Compare
- [x] Admin dashboard + insights

## Phase 5 — Evaluation

- [x] 100+ benchmark queries
- [ ] `npm run eval` (needs `OPENAI_API_KEY`)
- [x] Document first live checks in `docs/22-eval-notes.md`

## Phase 6 — Polish

Priority: search quality → demo reliability → UX → analytics → visual polish.

Do not polish unused screens.

---

## Current status

**Phases 1–4 implemented in the first build.** Docs, Next.js app, Mongo models, Khoj/traditional search, Ghar storefront, compare, admin, seed, and eval harness exist.

**Phase A–C (API + credits) implemented.** OpenAI key is local-only. Usage meter + v1 API + account portal are in the tree.

Still to verify on a running machine:

- [ ] `docker compose up -d mongo && npm run seed && npm run dev`
- [ ] Hero and non-hero queries through the UI
- [ ] `npm run eval` with an OpenAI key
- [ ] Write `docs/22-eval-notes.md` from the first real eval run

Update this file when a phase lands. Do not let it rot.

---

## Working agreements

- No hardcoded hero-query branches
- No vernacular stuffed into every `searchableText`
- No placeholder services that return empty arrays "for now" once a phase claims them done
- Prefer one clean module over a new abstraction
- After each milestone: run, fix, update this plan and the decision log if a choice changed
