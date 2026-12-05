# Success Metrics

## MVP is successful when

A stranger can open Ghar, type a messy query they did not see in our docs, and get a relevant product plus an explanation — and that search appears on `/admin`.

Qualitative bar: an ecommerce PM says "this is the problem our search has" within two minutes.

---

## Offline eval (required)

Benchmark file: `data/benchmark-queries.json` (≥ 100 queries).

Each row:

```json
{
  "id": "q017",
  "query": "bottle ke andar saaf karne wala brush",
  "expectedCanonical": "bottle cleaning brush",
  "expectedCategory": "cleaning",
  "acceptableCanonicals": ["bottle brush", "bottle cleaner"],
  "mustIncludeAny": ["brush"]
}
```

Scripts: `npm run eval`.

| Metric | Definition | MVP target |
| --- | --- | --- |
| Intent accuracy | canonical (or acceptable) match, normalized | ≥ 70% |
| Top-1 relevance | first product category/canonical acceptable | ≥ 60% |
| Top-5 relevance | any of top 5 acceptable | ≥ 80% |
| Zero-result rate (eval) | no products | < 10% on in-catalog intents |
| p50 latency | interpret + search | < 1.5s with warm cache off |
| Low-confidence rate | confidence < 0.55 | monitor, no hard fail |

Traditional mode on the same set should have a **materially worse** top-5 and higher zero-result rate. If it does not, our catalog is leaking vernacular cheats or the eval is too easy.

---

## Demo / sales metrics

- Time to first "wow" query: < 30 seconds
- Compare mode shows a visible gap on at least 15 prepared queries
- Admin shows the query after one search (no batch job)

---

## Later, on a live catalog

These are the numbers we sell:

- Zero-result rate (vernacular / long-tail slice)
- Search-to-click
- Search-to-cart
- Synonym suggestions accepted by merchandisers
- Recovered searches: Khoj results > 0 AND traditional results = 0

Do not promise a universal conversion lift. Promise lift on the query classes we claim to own.

---

## Failure metrics (stop and fix)

- Hero-style queries work, random purpose queries do not → overfit / hardcoded
- Latency > 4s p95 → unusable demo
- Brand queries (`milton bottle`) degrade vs traditional → ranking bug
- Dashboard empty after use → event pipeline broken
