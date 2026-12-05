# Khoj — Product Brief

**Khoj** is natural-language product discovery infrastructure for ecommerce.

Shoppers often know what they want and do not know what the catalog calls it. Khoj converts messy human product intent into ranked catalog results, then shows merchandisers the vocabulary gap between customers and the catalog.

This is not a shopping chatbot. It is not a product-name guesser. It is a query-understanding and retrieval layer that an ecommerce company can put in front of — or beside — existing search.

---

## One-sentence pitch

We help ecommerce search understand what customers mean, even when they do not know what the product is called.

---

## The problem in one example

A shopper types:

> "Mujhe woh tokri chahiye jisme hum bartan rakhte hain."

A typical keyword engine looks for those tokens in product titles and returns nothing, or returns unrelated baskets.

Khoj interprets the query as **utensil basket / dish basket / bartan basket**, searches the retailer's actual catalog, ranks relevant products, and records that customers use "bartan tokri" for a SKU titled "Stainless Steel Kitchen Organizer."

---

## Who it is for

**Primary buyer (B2B):** ecommerce product managers, merchandisers, and search owners at mid-market retailers — especially home, kitchen, grocery, general merchandise, and D2C brands in India.

**Primary user (B2C):** a shopper who searches by purpose, appearance, or vernacular language.

**Not the first customer:** Amazon, Flipkart, Zepto, Blinkit. They already have internal query-understanding teams. We use them as proof that the problem is real and expensive, not as a year-one sales target.

---

## What we are building now

A convincing, demoable MVP:

1. **Find products (`/try`)** — interpret a messy query, then show well-reviewed live listings.
2. **Khoj Engine** — intent extraction, synonym expansion, hybrid retrieval, ranking.
3. **v1 API** — the same engine behind a keyed catalog search for retailers.
4. **Analytics** — search quality, zero-results, and vocabulary-gap insights.

There is no public sample shop. The engine is the product. `/try` proves it on live store pages.

---

## Why this can be a company, not a feature

Generic "AI semantic search" is already a feature inside Algolia, Constructor, Bloomreach, Unbxd, and Shopify. If Khoj is only vector search plus a pretty UI, it dies.

Khoj's wedge is narrower and sharper:

- **Articulation-gap queries** — purpose, context, and physical description, not just synonyms.
- **Code-mixed vernacular** — Hinglish and spoken Indian English against English catalogs.
- **Vocabulary intelligence** — a merchandising product that says "your customers call this X, your catalog says Y."
- **Thin integration** — understand + optional retrieve. Do not force a retailer to rip out Algolia.

The durable asset is not "we called OpenAI." It is a growing map of how real shoppers name products, especially in India first, then in any market where shopper language and catalog language diverge.

---

## Success for this MVP

A person can type a messy query on `/try`, see a named product and real listings, and a product manager can see that query as a catalog opportunity in ops.

If that loop is real — not hardcoded — we have a demo worth showing.
