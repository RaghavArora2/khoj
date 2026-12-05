# Technical Architecture

## Goals

- One developer can run and understand the whole system.
- The Ghar UI is just a client of the public API.
- AI, retrieval, ranking, catalog, and analytics are separate modules.
- Local-first. Deployable later without a rewrite.
- No infrastructure we cannot justify on a 5,000 product catalog.

---

## High-level

```text
┌─────────────────────────────────────────────┐
│  Ghar storefront (Next.js)                  │
│  Home · Search · PDP · Cart · Compare       │
│  Admin analytics                            │
└──────────────────┬──────────────────────────┘
                   │ HTTP JSON
┌──────────────────▼──────────────────────────┐
│  Next.js Route Handlers  /api/*             │
│  thin: validate, call services, return      │
└──────────────────┬──────────────────────────┘
                   │
     ┌─────────────┼──────────────┬──────────────┐
     ▼             ▼              ▼              ▼
 IntentService  SearchService  CatalogService  AnalyticsService
     │             │
     ▼             ├─ KeywordSearch
 AiProvider        ├─ VectorSearch (VectorStore)
 (OpenAI first)    └─ RankingService
                   │
                   ▼
              MongoDB
         products · searches · events · insights
```

There is no separate Express process in the MVP. Next.js App Router hosts UI and API. That is Vercel-compatible and one fewer moving part. If API-only deploy is needed later, `src/server` can move behind Express without changing service contracts.

---

## Directory map

```text
khoj/
  docs/
  src/
    app/                  # routes + API
    components/           # UI
    lib/                  # shared client/server utils
    server/
      ai/                 # provider abstraction
      db/                 # mongoose connection
      models/
      services/
      search/             # keyword, vector, hybrid
  scripts/                # seed, eval
  data/                   # taxonomy, benchmark queries
```

---

## Runtime choices

| Concern | Choice | Why |
| --- | --- | --- |
| Language | TypeScript everywhere | One type system |
| UI | Next.js App Router + Tailwind | Fast to ship, good defaults |
| Font | Montserrat | Founder preference, clean ecommerce feel |
| API | Next.js route handlers | Simple, same origin |
| DB | MongoDB via Mongoose | Document model fits products + events |
| Vectors | Embeddings stored on product; in-process cosine | 5k × 1536 is trivial; Atlas adapter later |
| AI | `AiProvider` interface, OpenAI implementation | Do not scatter SDK calls |
| Local infra | Docker Compose for Mongo only | Optional Atlas URI |
| Hosting | Vercel (app) + MongoDB Atlas (later) | Matches stack; not required for MVP |

---

## Service contracts (conceptual)

**IntentService**  
`interpret(query, context) → ProductIntent`

**CatalogService**  
CRUD / upsert / sync / get by id / list featured.

**SearchService**  
`search({ query, mode: "khoj" | "traditional", limit })`  
Orchestrates intent (khoj mode), retrieval, ranking, persistence.

**RankingService**  
`rank(candidates, signals) → RankedProduct[]`  
Pure function over features. Easy to evolve.

**AnalyticsService**  
Record searches and events; aggregate KPIs; upsert catalog insights.

---

## Request path for a Khoj search

1. Validate query and session id.
2. `IntentService.interpret` via `AiProvider` (timeout + fallback).
3. Build retrieval text: canonical + synonyms + category + original query.
4. Keyword search over catalog fields.
5. Vector search over product embeddings using the expanded text embedding.
6. Merge candidates, `RankingService.rank`.
7. Persist `SearchQuery`, impressions, refresh insight.
8. Return intent, explanation, products, timings.

Traditional mode skips 2–3 and 5 (or uses vector on the raw query only — we skip it so the comparison stays honest). Traditional is lexical match on the raw string against name, description, brand, category.

---

## What we explicitly do not introduce

- Redis (cache in-process / Mongo later if needed)
- Kafka / queues (seed and search are request/response)
- Kubernetes
- A second language runtime
- Per-request new Mongo connections (single cached connection)

---

## Extensibility hooks (exist, unused)

- `AiProvider` can add a second model or a local mock for tests.
- `VectorStore` interface: `InMemoryCosineStore` now, `AtlasVectorStore` later.
- `SearchEvent.eventType` already includes `purchase` though checkout is absent.
- Product documents can hold `imageEmbedding` later without a new collection.
