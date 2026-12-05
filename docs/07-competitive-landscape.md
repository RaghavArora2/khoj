# Competitive Landscape

## How to read this

Almost every serious ecommerce company will say they "understand intent." Most of them mean: better synonyms, typo tolerance, and vector similarity over English catalog text.

Khoj only wins if we are specific: **articulation-gap queries** (purpose / vernacular / description) plus **vocabulary intelligence** for mid-market catalogs, delivered as a layer rather than a platform rip-and-replace.

---

## Conceptual competition

### 1. Traditional keyword search

Elasticsearch, OpenSearch, MySQL `LIKE`, Shopify default search, custom Mongo text indexes.

**Strengths:** Fast, cheap, excellent for brand/SKU, well understood.  
**Weakness:** Dies on vocabulary mismatch.  
**Our move:** Use this as the baseline in compare mode. Never claim we replace it for exact match.

### 2. Semantic / vector search

Embeddings over query and product text. Now table-stakes (Shopify semantic search, Algolia NeuralSearch, Elastic ELSER, Flipkart FCC semantic retrieval).

**Strengths:** Synonyms and long-tail English.  
**Weakness:** Soft matches; weak explanations; Hinglish purpose sentences are uneven; no merchandising action by itself.  
**Our move:** Vector is one signal. Intent extraction is the bridge.

### 3. Ecommerce search SaaS

| Vendor | What they optimize | Gap vs Khoj wedge |
| --- | --- | --- |
| **Algolia** | Developer-first, latency, configurable ranking. NeuralSearch on higher tiers. | English-first, expensive semantic tier, synonym work still often manual, not a vernacular articulation product. |
| **Constructor** | Revenue-ranked discovery, personalization. | Needs traffic. Overkill and priced for larger retailers. |
| **Bloomreach** | Search + content + CDP. | Platform sale, long cycle. |
| **Netcore Unbxd** | India-relevant, query understanding, synonym/transliteration *opportunities*. | Closest competitor. Broader suite. Less focused on purpose-shaped spoken queries as the hero use case. |
| **Coveo / FactFinder** | Enterprise / B2B. | Wrong segment. |
| **Seekora and similar AI-native search startups** | Neural search + plugins. | Crowded "we replaced keywords" story. |

Unbxd is the honest near-competitor in India. They already surface synonym and transliteration opportunities. Differentiation must be: **purpose-language and code-mixed articulation as the default path**, a thin API (not a merchandising suite), and a demo that makes the gap visceral in seconds.

### 4. AI shopping assistants / conversational commerce

Perplexity shopping, retailer GPTs, "ask our AI."

**Strengths:** Memorable UX.  
**Weakness:** Wrong integration model for a store that already has a search box. Higher latency. Harder to attribute. Trains the market to see this as a gadget.

**Our move:** Do not ship a chat UI.

### 5. Visual search

Syte, ViSenze, retailer camera search.

**Strengths:** Real for fashion and décor.  
**Weakness:** Different input. We will add image → same intent object later.

### 6. In-house at Amazon / Flipkart / quick commerce

Flipkart's Hinglish translation model and articulation-gap examples (`baal hawa machine` → hair dryer) prove the problem. These teams will not buy Khoj.

**Our move:** Cite them as existence proof. Sell to everyone who cannot staff that team.

### 7. Do nothing / synonym spreadsheets

Still the default for most mid-market stores. This is the real competitor in year one.

---

## Differentiation we will actually claim

1. **Articulation-gap first.** The hero query is a spoken purpose, not "sneakers" vs "running shoes."
2. **Code-mixed Indian language as a design center**, not an enrichment add-on.
3. **Explicit intent object** — canonical product, synonyms, confidence — that a retailer can send to *their* search engine.
4. **Vocabulary intelligence** as a product, not a hidden log.
5. **Layer, not platform.** Integrate in a day. Keep Algolia if you have it.

---

## Positioning sentence

> Algolia makes search fast. Constructor makes search convert. Khoj makes search understand the customer who cannot name the SKU.

---

## Risk

If we market "AI search for ecommerce," we are in a feature war we will lose. If we market "the layer that understands unnamed, vernacular, purpose-based product intent — and shows you the catalog gaps," we have a wedge.
