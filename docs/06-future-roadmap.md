# Future Roadmap

Build in this order. Do not pull later items into the MVP because they are interesting.

---

## Now — MVP

Working Ghar storefront, Khoj hybrid search, compare mode, analytics, 5k catalog, 100-query eval.

---

## Next — Design-partner ready (V1.1)

- Tenant id on all records (single-tenant still fine in code)
- Optional API key middleware
- `POST /api/understand` that returns intent + rewritten query *without* requiring Khoj to retrieve
- Shopify-shaped product JSON ingest
- Latency budget and LLM timeout/fallback hardening
- Eval harness in CI against a frozen snapshot
- Devanagari Hindi queries

This is the smallest version a real store could try on a staging catalog.

---

## Then — Intelligence (V1.2)

- Image search: photo → product type → retrieval (architecture already isolates intent)
- Voice: browser speech → same search endpoint
- Query clustering for insights (more than exact-string frequency)
- Suggested title rewrites, not just synonyms
- Missing-product demand ("people want X, catalog has no X")

---

## Later — Platform (V2)

- Multi-language India (ta/te/bn romanized)
- Connectors: Shopify, WooCommerce, custom CSV
- Merchandiser accept/reject on synonym suggestions, written back to catalog
- Ranking features from live CTR
- Atlas Vector Search adapter for larger catalogs
- Sandbox vs production catalogs

---

## Not on the roadmap unless a customer pays for it

- Full conversational commerce agent
- Ads / sponsored product ranking
- Replacing checkout
- Building our own embedding model from scratch before we have query logs
