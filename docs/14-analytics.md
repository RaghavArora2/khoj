# Analytics

Analytics is part of the product, not an afterthought. Khoj's B2B story is: we recover searches *and* we tell you how customers speak.

---

## What we measure

### Volume and quality

- Total searches
- Searches by mode (khoj / traditional)
- Zero-result count and rate
- Low-confidence interpretations (confidence < 0.55)
- Latency (stored per search; p50/p95 can be computed later)

### Outcomes

- Impressions (results shown)
- Clicks
- Add to cart
- CTR = clicks / searches with results
- Search-to-cart = add_to_cart / searches

Purchase is modeled but not collected until checkout exists.

### Language of demand

- Top raw queries
- Top inferred canonical products
- Queries where raw text and canonical product differ (the interesting set)
- Suggested synonyms vs current catalog titles

---

## Insight generation

On each Khoj search (and periodically from aggregates):

1. Normalize the query.
2. Upsert `CatalogInsight` keyed by normalized query (MVP) or by canonical product (better, soon).
3. Increment frequency, update average confidence, store sample raw query.
4. If results exist, record distinct product names as `catalogTerms`.
5. Compose `opportunity` when:
   - canonical product does not appear in the top result titles, or
   - query tokens are vernacular / purpose-like and titles are commercial, or
   - zero-result despite a confident intent (possible missing assortment)

Example insight copy:

```text
Users searched: "bartan rakhne wali tokri"
AI interpretation: Utensil Basket
Current catalog terminology: "Stainless Steel Kitchen Organizer"
Opportunity: Add "bartan basket", "utensil basket", "dish basket" as searchable synonyms.
```

This copy is templated from structured fields, not a second LLM call, so the dashboard stays fast and deterministic.

---

## Admin UI

Single `/admin` surface:

1. KPI cards
2. Zero-result and low-confidence lists
3. Top queries and top intents
4. Insight table (the hero)
5. Recent searches

No charts library required for MVP if tables and numbers are clear. Simple bars are fine. No fake realtime websocket.

---

## What we will not fake

- Do not seed 10,000 fake historical searches to make charts look busy.
- After seed, the dashboard may be empty. That is correct. Use the storefront, then refresh admin.
- Optional: `scripts/seed-demo-traffic.ts` later, clearly labeled as demo traffic, not default.

---

## Privacy

MVP is a demo catalog and anonymous session ids. No emails, no PII. When real retailers arrive: do not store raw queries longer than agreed, and never send PII to the LLM provider. See `16-security.md`.
