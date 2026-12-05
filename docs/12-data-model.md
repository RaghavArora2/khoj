# Data Model

MongoDB collections. Mongoose schemas live in `src/server/models`.

---

## Product

| Field | Type | Notes |
| --- | --- | --- |
| `_id` | ObjectId | |
| `sku` | string | stable external id |
| `name` | string | commercial title |
| `description` | string | English catalog copy |
| `category` | string | |
| `subcategory` | string | |
| `brand` | string | |
| `price` | number | INR |
| `currency` | string | `"INR"` |
| `images` | string[] | URLs |
| `attributes` | object | material, color, size, etc. |
| `synonyms` | string[] | merchant-style, mostly English |
| `tags` | string[] | |
| `searchableText` | string | denormalized commercial text |
| `embedding` | number[] | optional until seeded |
| `inStock` | boolean | |
| `rating` | number | demo only |
| `reviewCount` | number | demo only |
| `createdAt` | date | |
| `updatedAt` | date | |

Indexes: `{ sku: 1 }` unique, text index on `searchableText`, `{ category: 1, subcategory: 1 }`.

---

## SearchQuery

| Field | Type | Notes |
| --- | --- | --- |
| `query` | string | raw |
| `normalizedQuery` | string | |
| `mode` | `"khoj" \| "traditional"` | |
| `interpretedIntent` | object | ProductIntent snapshot |
| `canonicalProduct` | string | denormalized |
| `confidence` | number | |
| `interpretationSource` | `"model" \| "fallback"` | |
| `resultIds` | string[] | product ids in rank order |
| `resultCount` | number | |
| `zeroResult` | boolean | |
| `latencyMs` | number | |
| `sessionId` | string | |
| `createdAt` | date | |

---

## SearchEvent

| Field | Type | Notes |
| --- | --- | --- |
| `searchId` | ObjectId | |
| `productId` | ObjectId | optional for search-level events |
| `eventType` | `"impression" \| "click" \| "add_to_cart" \| "purchase"` | |
| `position` | number | optional rank |
| `sessionId` | string | |
| `createdAt` | date | |

---

## CatalogInsight

| Field | Type | Notes |
| --- | --- | --- |
| `normalizedQuery` | string | cluster key (exact-normalized in MVP) |
| `sampleQuery` | string | last raw variant |
| `inferredIntent` | string | canonical product |
| `category` | string | |
| `suggestedSynonyms` | string[] | |
| `catalogTerms` | string[] | titles actually retrieved |
| `opportunity` | string | human-readable action |
| `frequency` | number | |
| `avgConfidence` | number | |
| `zeroResultRate` | number | |
| `clickThroughRate` | number | |
| `updatedAt` | date | |

MVP clustering is exact normalized query. V1.2 can cluster by canonical product.

---

## Session / cart (client)

Cart is client-side (localStorage) in the MVP. No `Order` collection. `purchase` exists on events for later.

---

## Tenancy

No `tenantId` in MVP. Adding it later is a field + index, not a redesign. Documented so we do not pretend we are multi-tenant today.
