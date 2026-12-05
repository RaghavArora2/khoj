# Business Model

## Who pays

Mid-market ecommerce companies that already have a catalog and a search box, and lose revenue when shoppers cannot name the SKU.

First reachable buyers:

- Indian D2C home, kitchen, personal care, and general merchandise
- Regional grocery / general stores on Shopify or custom stacks
- Ecommerce agencies who implement search for those brands

Not year-one: Amazon, Flipkart, Zepto, IKEA. They validate the problem. They do not validate the sales motion.

---

## Why they would pay

Search quality is already a budget line (Algolia, Unbxd, or engineering time). Khoj is cheaper to try than replacing search, and the insight ("your customers say X") is something merchandisers can use even if retrieval stays in-house.

The economic story:

- Lower zero-result rate on long-tail / vernacular queries
- Higher search-to-click and search-to-cart
- Catalog language that actually matches demand
- Demand signals for products people want but cannot find

We should refuse to sell on "AI" alone. Sell on measured search lift plus a weekly insights habit.

---

## Packaging (directional)

### Understand

Query → intent + rewritten terms + synonyms. Retailer keeps their search engine.

**Price shape:** per 1,000 understand calls, with a monthly minimum.

This is the thin wedge and the easiest integration.

### Discover

Understand + retrieve + rank against a synced catalog.

**Price shape:** per 1,000 searches + catalog size band.

This is what Ghar demonstrates.

### Insights

Vocabulary gaps, zero-result clusters, missing-product demand.

**Price shape:** per catalog / seat, or bundled above a search volume.

This is the expansion revenue and the reason merchandisers log in.

Enterprise contracts (SLA, VPC, SSO) are out of scope until a customer asks.

---

## Design-partner motion

1. Load a subset of their catalog (or a category).
2. Run their last 90 days of search queries (or a sample) through Khoj offline.
3. Show: zero-result recovery rate, example side-by-sides, synonym opportunities.
4. Wire `POST /api/search` on staging with a kill switch.
5. Charge a modest monthly after a 2–4 week pilot.

Do not lead with a consumer app. Lead with their own query logs.

---

## Unit economics (sanity, not a model)

- LLM intent: one small/cheap model call per search (cache aggressive on normalized queries).
- Embeddings: once per product on ingest; query embedding once per uncached search.
- 5k–100k SKU catalogs fit a simple architecture. The cost risk is uncached LLM calls on head queries — so cache.

If we cannot keep variable cost well below mid-market SaaS willingness (~tens of thousands of rupees per month for a small store, more for larger), the product is wrong.

---

## Challenge: is this a feature?

Yes, if we only retrieve. The company-shaped part is:

1. A data asset of how people name products (especially India).
2. An insights loop merchandisers depend on.
3. An integration that does not require ripping out search.

If after a year we only have a demo store and no query-language data from live catalogs, we built a feature. The implementation plan treats live query logs as the real moat, not the Next.js app.

---

## What we will not do

- Ads-funded consumer search
- Take a cut of GMV in MVP (retailers will reject this before they trust quality)
- Price like enterprise discovery suites
