# Search Architecture

## Thesis

Keyword search is precise and brittle. Vector search is flexible and vague. An LLM intent layer is good at turning speech into a product type. Khoj uses all three, with a ranking function that can change without rewriting retrieval.

---

## Modes

### Traditional

Input: raw query.  
Retrieve: Mongo text / token match on `name`, `description`, `brand`, `category`, `subcategory`.  
No synonym expansion. No intent. No vernacular cheat fields.

This is the control group.

### Khoj

1. Interpret query → `ProductIntent`.
2. Retrieve with expanded language.
3. Rank with multiple signals.
4. Explain.

---

## Retrieval

### Keyword

MongoDB text index on a `searchableText` field built from commercial catalog language only:

- name, description, brand, category, subcategory
- merchant-style English synonyms and tags
- attribute values

`searchableText` must **not** be stuffed with Hinglish demo phrases. If we do that, traditional search "magically" works and the proof is fake.

Implementation: text index plus a simple token overlap scorer so we can combine with other features. For small catalogs we may also filter by category when intent confidence is high.

### Vector

Each product has an `embedding` over commercial text (name + description + category + English synonyms).

Query embedding is computed from **expanded intent text**, not only the raw Hinglish string:

```text
canonicalProduct + synonyms + category + useCase + originalQuery
```

Store: `number[]` on the product. Search: cosine similarity in process over the candidate set or the full 5k. At this scale a full scan is fine (~10ms).

`VectorStore` interface:

```text
upsert(id, vector, payload)
query(vector, k) → { id, score }[]
```

MVP adapter: `LocalCosineStore` loaded from Mongo on boot (or queried ad hoc).  
Later adapter: MongoDB Atlas Vector Search. Same interface.

### Candidate merge

Union of keyword hits and vector hits. Deduplicate by product id. Cap before ranking (e.g. 80).

---

## Ranking

`RankingService` receives candidates plus features and returns a score.

MVP features:

| Feature | Source | Role |
| --- | --- | --- |
| `semanticScore` | cosine | meaning |
| `keywordScore` | text / token overlap vs expanded terms | precision |
| `categoryMatch` | intent.category vs product.category | constraint |
| `attributeMatch` | extracted attrs vs product.attrs | color/material/size |
| `intentConfidence` | intent.confidence | dampen wild interpretations |
| `titleExactBoost` | canonical / synonym in product name | commercial-name hit |
| `pricePresence` | always 0 in MVP | placeholder slot |

Weights live in one config object. No hidden magic in the UI.

Future features (slots only): CTR, stock, margin, recency.

---

## Why not vector-only

- Brand and model queries ("milton", "boat airdopes") must exact-match.
- Purpose queries need the LLM to name the product type; raw-vector Hinglish is unreliable.
- Soft similarity retrieves "any kitchen object" for a tokri query if unchecked.

---

## Latency budget (MVP target)

| Step | Target |
| --- | --- |
| Intent LLM | 400–900 ms (small model, short JSON) |
| Query embed | 50–150 ms |
| Retrieve + rank | < 50 ms on 5k |
| Total p50 | < 1.2 s |
| Total p95 | < 2.5 s |

Cache intent + query embedding on a normalized query string in memory (and later Mongo). Repeated demo queries should feel instant.

---

## Honesty rules

1. Do not special-case example queries from the brief.
2. Do not write vernacular aliases onto every product to win the demo.
3. Traditional mode must use the same catalog and a weaker query path.
4. If intent confidence is low, say so and still retrieve best-effort.
