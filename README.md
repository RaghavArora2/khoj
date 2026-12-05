# Khoj

Natural-language product discovery for ecommerce.

Shoppers describe products by purpose, appearance, and vernacular language. Catalogs use commercial names. Khoj interprets the query, retrieves from the retailer's catalog, and shows merchandisers the vocabulary gap.

The consumer surface is **Find products** at `/try`. Retailers call the same engine on `/api/v1`.

This is not a shopping chatbot.

---

## Product thesis

We help ecommerce search understand what customers mean, even when they do not know what the product is called.

Read [Product brief](docs/00-product-brief.md) first. Architecture starts at [Technical architecture](docs/09-technical-architecture.md).

---

## Product docs

Written before and during the build. Start with the brief.

| # | Doc | What's inside |
| --- | --- | --- |
| | **Product** | |
| 00 | [Product brief](docs/00-product-brief.md) | What Khoj is, who it is for, the MVP surfaces, and why it is a company rather than a search feature. |
| 01 | [Problem](docs/01-problem.md) | The articulation gap between shopper language and catalog titles, and why keyword search fails, especially in India. |
| 02 | [Product vision](docs/02-product-vision.md) | Query understanding and retrieval as a layer, what Khoj is not, and the shopper vs retailer north-star. |
| 03 | [User personas](docs/03-user-personas.md) | Shopper, PM, merchandiser, and integrator personas, plus who the MVP is not for. |
| 04 | [User flows](docs/04-user-flows.md) | Shopper search, exact-match, compare, merchandiser insights, and API integration flows. |
| 05 | [MVP scope](docs/05-mvp-scope.md) | In-scope engine, catalog, surfaces, API, and eval, plus deliberate cuts. |
| 06 | [Future roadmap](docs/06-future-roadmap.md) | Ordered post-MVP work (design-partner, intelligence, platform) and what is not on the roadmap. |
| 07 | [Competitive landscape](docs/07-competitive-landscape.md) | Keyword, vector, SaaS search, chat, and in-house teams versus Khoj's wedge. |
| 08 | [Business model](docs/08-business-model.md) | Who pays, Understand / Discover / Insights packaging, and the design-partner motion. |
| | **Engineering** | |
| 09 | [Technical architecture](docs/09-technical-architecture.md) | Next.js + Mongo layout, service modules, and local-first runtime choices. |
| 10 | [Search architecture](docs/10-search-architecture.md) | Traditional vs Khoj modes, keyword + vector retrieval, and RankingService. |
| 11 | [AI intent system](docs/11-ai-intent-system.md) | ProductIntent schema, AiProvider, prompt policy, and fallback when the model is down. |
| 12 | [Data model](docs/12-data-model.md) | Mongo collections for products, searches, events, and catalog insights. |
| 13 | [API spec](docs/13-api-spec.md) | Ghar `/api/*` vs keyed `/api/v1/*` routes, request/response shapes, and auth. |
| 16 | [Security](docs/16-security.md) | Current auth posture, secrets, prompt-injection limits, and what is accepted in the MVP. |
| 17 | [Deployment](docs/17-deployment.md) | Local run, Docker Mongo, env vars, later Vercel/Atlas, and the health check. |
| 18 | [Testing strategy](docs/18-testing-strategy.md) | Unit, integration, eval harness, smoke demo checks, and what is out of MVP. |
| 19 | [Implementation plan](docs/19-implementation-plan.md) | Build phases with checkboxes and current status of the first build. |
| | **Measurement** | |
| 14 | [Analytics](docs/14-analytics.md) | Search quality, outcomes, vocabulary-gap insight generation, and the admin surface. |
| 15 | [Success metrics](docs/15-success-metrics.md) | Offline eval targets, demo bar, later live-catalog numbers, and failure metrics. |
| 22 | [Eval notes](docs/22-eval-notes.md) | Live check results from 2026-08-14: health, Khoj vs traditional, v1 credits, and spend. |
| | **Decisions & GTM** | |
| 20 | [Decision log](docs/20-decision-log.md) | Dated product and architecture decisions, newest first. |
| 21 | [Demo script](docs/21-demo-script.md) | A 6–8 minute PM walkthrough of search, compare, insights, and the API close. |
| 30 | [SEO playbook](docs/30-seo-playbook.md) | Founder tasks after ship: domain, Search Console, analytics, and keyword map. |
| 40 | [Roadmap](docs/40-roadmap.md) | Done vs founder-blocked vs next/later work for Artha (`/try`, no public demo shop). |

---

## Quick start

```bash
cp .env.example .env.local
docker compose up -d mongo
npm install
npm run seed
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) (or the port Next prints if 3000 is taken).

`OPENAI_API_KEY` is required for a serious Khoj demo. Without it the app still runs; Hinglish purpose queries will look like traditional search (often zero results). That is honest, not a bug. Put the key in `.env.local`, then restart `npm run dev`. Re-run `npm run seed` if you want product embeddings.

---

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Next.js local server |
| `npm run seed` | Generate ~5,000 products |
| `npm run eval` | Benchmark ≥100 natural-language queries |
| `npm run build` | Production build |

---

## Docs

See `/docs`. Implementation status lives in [Implementation plan](docs/19-implementation-plan.md).
