# MVP Scope

## Proof we must produce

> Messy human language can be converted into useful product discovery significantly better than ordinary keyword search — and a retailer can see the vocabulary gap.

If a PM types `"woh tokri jisme bartan rakhte hain"` and gets utensil baskets, an explanation, and an insight row, the MVP works. If that only works because we hardcoded the example, the MVP fails.

---

## In scope

### Engine

- Natural-language queries: English, Hinglish, purpose, description, problem
- Structured intent extraction (canonical product, category, use case, synonyms, language, confidence)
- Hybrid retrieval: keyword + semantic + category/attribute signals
- Ranking abstraction that can take more signals later
- Short explanation for the UI
- Traditional vs Khoj compare
- Event logging: search, impression, click, add_to_cart
- Vocabulary-gap insights derived from search logs

### Catalog

- ~5,000 realistic demo products
- Categories: kitchen, home, cleaning, bathroom, electronics, mobile accessories, office, personal care, storage, grocery, utility
- Commercial titles that often *do not* contain the vernacular query
- Images, brands, prices, attributes, English synonyms/tags

### Surfaces

- Ghar homepage
- Search results
- Product detail
- Basic cart
- Admin analytics + insights
- Compare view

### API

- `POST /api/search`
- `POST /api/catalog/products`
- `POST /api/catalog/sync`
- `POST /api/events`
- `GET /api/analytics`
- `GET /api/insights`
- `GET /api/products/:id`

### Evaluation

- ≥100 labeled natural-language queries
- Intent accuracy, top-1 / top-5 relevance, zero-result rate, latency

---

## Out of scope (deliberate)

| Cut | Why |
| --- | --- |
| Chat / multi-turn assistant | Wrong product shape |
| Checkout and payments | Not needed to prove discovery |
| Auth, tenants, API keys | Architecture allows later; slows the proof |
| Image search | Architect for it; do not build it |
| Voice search | Same |
| Atlas Vector Search as a hard dependency | 5k vectors rank in-process; Atlas is a later adapter |
| Kubernetes, Redis, Kafka, microservices | No MVP reason |
| Personalization / user profiles | Needs real traffic |
| Manual merchandising rules UI | Insights first |
| Multi-catalog production sync connectors | One demo catalog + generic upsert API |
| Hindi Devanagari as a first-class eval target | Romanized Hinglish is the dominant typed form; Devanagari can follow |
| Fine-tuned custom models | Provider LLM + embeddings are enough to prove |

---

## Scope challenges (product lead)

**5,000 products is right; LLM-generating each one is wrong.** We generate from product families with commercial-name variation. Embeddings are computed at seed time when an API key is present.

**"I don't know what it's called" should not be a hidden mode.** It is the default search. Compare mode is a separate demo tool.

**Do not put vernacular phrases on every product document.** That would make traditional search look artificially good and invalidate the proof. Vernacular language lives in the query and in eval labels, not as a cheat-code field on every SKU.

**Admin is not optional.** Without insights, we are a novelty search box. With insights, we have a B2B product.

---

## MVP non-goals that people will ask for

- "Can it also recommend related products?" — later
- "Can it write product titles?" — later, insights may suggest
- "Can we WhatsApp it?" — no
- "Can it replace Algolia this quarter?" — no, and we should not try
