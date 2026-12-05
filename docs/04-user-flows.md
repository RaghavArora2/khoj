# User Flows

## Flow A — Shopper finds a product they cannot name

```text
Homepage
  → Focus "What are you looking for?"
  → Types a natural query (Hinglish / purpose / description)
  → Submits (Enter)
  → Khoj interprets intent
  → Results page
        • Interpretation banner (canonical name + synonyms + short "based on")
        • Ranked product grid
  → Taps a product
  → Product detail
  → Add to cart
  → Cart (no checkout)
```

Events recorded: `search`, `impression`, `click`, `add_to_cart`.

Empty or low-confidence state: still show best-effort results, plus an honest "we're not sure" treatment. Never fake certainty.

---

## Flow B — Shopper uses a normal keyword

```text
Types "milton bottle" or "usb-c cable"
  → Intent service still runs (fast path, high confidence, product/brand)
  → Results behave like a good ecommerce search
  → Interpretation banner is quieter when the query already is the product name
```

Khoj must not make exact-match search worse. Brand and SKU queries are a correctness test, not a showcase.

---

## Flow C — Compare traditional vs Khoj (demo / sales)

```text
Search (or /compare)
  → Same query executed in two modes
        • traditional: lexical match on raw query
        • khoj: intent + hybrid retrieval
  → Two columns or a toggle
  → Metrics strip: result count, zero-result, latency, confidence
```

This flow is for Rohan (PM), not Ananya. It is linked from the header as "Compare" so a demo can switch in one click.

---

## Flow D — Merchandiser reviews vocabulary gaps

```text
/admin
  → Overview KPIs (searches, zero-result rate, CTR, add-to-cart)
  → Top queries
  → Inferred intents
  → Insights list
        • query cluster
        • canonical interpretation
        • current catalog language
        • suggested synonyms
        • frequency
  → Click through to example searches
```

No editing of the live catalog in MVP. Insights are read-only recommendations.

---

## Flow E — External catalog search (API, future-facing now)

```text
Retailer syncs products  →  POST /api/catalog/products or /sync
Shopper query on retailer site  →  POST /api/search
Retailer UI renders our response
Shopper clicks  →  POST /api/events
Retailer dashboard  →  GET /api/analytics  and  GET /api/insights
```

The Ghar storefront is the first client of this same API. We do not give the storefront a private backdoor.

---

## Flow F — Failure and fallback

```text
LLM timeout or missing key
  → Keyword + catalog text search still runs
  → Response flags interpretationSource = "lexical_fallback"
  → UI does not claim "we think you're looking for" unless confidence warrants it

No products
  → Zero-result state with the interpretation (if any) and a browse prompt
  → Event recorded as zero-result (critical for analytics)
```
