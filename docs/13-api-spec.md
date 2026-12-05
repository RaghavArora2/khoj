# API Spec

Two surfaces:

- **Ghar (demo):** `/api/search`, `/api/events`, `/api/analytics` — no customer API key. Still counts against the platform OpenAI $5 cap.
- **Integrators:** `/api/v1/*` — `Authorization: Bearer khoj_...`. Deducts credits. 401 / 402 / 429 as documented on `/developers`.

Public catalog write routes are locked. Use `POST /api/v1/catalog/products` or `npm run seed`.

---

## POST /api/search

Interpret (optional) and retrieve.

```json
{
  "query": "woh tokri jisme bartan rakhte hain",
  "mode": "khoj",
  "sessionId": "sess_...",
  "limit": 24
}
```

`mode`: `"khoj"` | `"traditional"`. Default `"khoj"`.

**200**

```json
{
  "searchId": "665f...",
  "query": "woh tokri jisme bartan rakhte hain",
  "mode": "khoj",
  "interpretation": {
    "intent": "find_product",
    "canonicalProduct": "utensil basket",
    "category": "kitchen",
    "useCase": "holding utensils",
    "synonyms": ["utensil basket", "dish basket", "bartan basket"],
    "language": "hinglish",
    "confidence": 0.91,
    "explanationCues": ["tokri", "bartan rakhne"],
    "source": "model"
  },
  "explanation": {
    "headline": "Utensil Basket",
    "alsoKnownAs": ["Dish Basket", "Bartan Basket"],
    "basedOn": "tokri + bartan rakhne + kitchen context"
  },
  "products": [
    {
      "id": "...",
      "name": "Steel Kitchen Organizer",
      "brand": "Prestige",
      "price": 499,
      "currency": "INR",
      "image": "https://...",
      "category": "kitchen",
      "score": 0.83
    }
  ],
  "meta": {
    "resultCount": 18,
    "zeroResult": false,
    "latencyMs": 842
  }
}
```

---

## POST /api/catalog/products and POST /api/catalog/sync

**401.** Public catalog writes are locked. Seed via `npm run seed` (service layer) or `POST /api/v1/catalog/products` with a Bearer key.

---

## GET /api/products/:id

Full product for PDP.

---

## GET /api/products

Optional `?category=&q=&limit=` for homepage merchandising. Not a substitute for `/api/search`.

---

## POST /api/events

```json
{
  "searchId": "665f...",
  "productId": "665f...",
  "eventType": "click",
  "position": 2,
  "sessionId": "sess_..."
}
```

**204** empty.

---

## GET /api/analytics

Overview KPIs + distributions.

```json
{
  "totals": {
    "searches": 1280,
    "khojSearches": 900,
    "traditionalSearches": 380,
    "zeroResults": 94,
    "zeroResultRate": 0.07,
    "lowConfidence": 61,
    "clicks": 410,
    "addToCarts": 88,
    "clickThroughRate": 0.32,
    "conversionRate": 0.069
  },
  "topQueries": [{ "query": "...", "count": 40, "canonicalProduct": "utensil basket" }],
  "topIntents": [{ "canonicalProduct": "utensil basket", "count": 52 }],
  "recentSearches": []
}
```

---

## GET /api/insights

Vocabulary opportunities.

```json
{
  "insights": [
    {
      "id": "...",
      "query": "bartan rakhne wali tokri",
      "inferredIntent": "Utensil Basket",
      "suggestedSynonyms": ["bartan basket", "utensil basket", "dish basket"],
      "catalogTerms": ["Stainless Steel Kitchen Organizer"],
      "frequency": 12,
      "opportunity": "Add vernacular and purpose synonyms to kitchen organizer SKUs.",
      "avgConfidence": 0.9
    }
  ]
}
```

---

## GET /api/health

```json
{
  "ok": true,
  "mongo": true,
  "products": 5000,
  "ai": "configured",
  "aiSpendUsd": 0.001,
  "capUsd": 5,
  "remainingUsd": 4.999,
  "aiCalls": 14
}
```

---

## Integrator API (`Authorization: Bearer khoj_...`)

Same search engine as Ghar. Credits decrement on search and understand only. Ghar stays free.

| Method | Path | Credits |
| --- | --- | --- |
| POST | `/api/v1/search` | 1 |
| POST | `/api/v1/understand` | 1 |
| POST | `/api/v1/events` | 0 |
| POST | `/api/v1/catalog/products` | 0 |
| GET | `/api/v1/usage` | 0 |

`POST /api/v1/search` body/response match `/api/search`, plus `creditsRemaining`.

`POST /api/v1/understand` returns intent + `rewrittenQuery` without retrieval.

Copy-paste curls: `/developers`.

---

## Account

| Method | Path | Notes |
| --- | --- | --- |
| POST | `/api/auth/signup` | 50 free credits |
| POST | `/api/auth/login` | httpOnly session cookie |
| POST | `/api/auth/logout` | |
| GET | `/api/auth/me` | |
| GET | `/api/account` | balance, keys, ledger |
| POST | `/api/account/keys` | secret shown once |
| DELETE | `/api/account/keys/:id` | revoke |
| POST | `/api/account/checkout` | Stripe or 503 `PAYMENTS_UNAVAILABLE` |
| POST | `/api/stripe/webhook` | credits the ledger |
| POST | `/api/admin/credits` | `Authorization: Bearer $ADMIN_SECRET` |

Credit packs: Starter $5 → 500, Growth $20 → 2,500.

---

## Errors

```json
{ "error": { "code": "BAD_QUERY", "message": "query is required" } }
```

| Code | HTTP |
| --- | --- |
| BAD_QUERY | 400 |
| UNAUTHORIZED | 401 |
| INSUFFICIENT_CREDITS | 402 |
| NOT_FOUND | 404 |
| PAYMENTS_UNAVAILABLE | 503 |
| BUDGET_EXCEEDED | 429 |
| UPSTREAM_AI | 502 (search still may 200 with fallback) |
| INTERNAL | 500 |

Search prefers **200 with fallback interpretation** over 502 when retrieval can still run.
