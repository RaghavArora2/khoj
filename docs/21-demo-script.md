# Demo Script

Time: 6–8 minutes. Audience: ecommerce PM or merchandiser.

---

## Setup

- `npm run dev`, Mongo up, `OPENAI_API_KEY` set, catalog seeded
- `/admin` should start sparse; that is fine
- Browser width: desktop

---

## 1. Frame (30s)

> Shoppers know the job. Catalogs know the SKU name. Search fails in the gap. Khoj is infrastructure you put in front of existing search — this store is just the proof.

Open Ghar homepage. Point at the search prompt, not a chat widget.

---

## 2. The gap (90s)

Type: `bartan rakhne wali tokri`

Show Khoj results and the interpretation banner.

Open Compare, same query. Traditional should be weak or empty.

Do **not** apologize if traditional returns a random basket. Explain precision vs intent.

---

## 3. Generalization (2 min)

Run 3–4 queries that are *not* the hero example:

- `woh chhota brush jisse bottle ke andar clean karte hain`
- `something to keep my wet toothbrushes`
- `charger ko table se girne se rokne wala`
- `roti garam rakhne wala dabba`

Click one PDP, add to cart. Show this is a store, not a playground.

Then one exact query: `usb c cable` or a seeded brand. Khoj must not look stupid.

---

## 4. Insights (90s)

Open `/admin`.

Point at: the queries just run, inferred intents, and an opportunity that says the catalog title ≠ shopper language.

> This is what we sell your merchandiser. Not a chatbot transcript.

---

## 5. Integration close (60s)

> Same `/api/search` the store uses. You can take only the interpretation and send rewritten terms to Algolia. You do not replace checkout or catalog.

Stop. Do not show architecture diagrams unless asked.

---

## Backup queries if a call fails

Keep a short list in `data/benchmark-queries.json`. If the model is down, say so, show traditional vs fallback, and do not fake a banner.
