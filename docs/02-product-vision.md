# Product Vision

## The product

Khoj is a **query understanding and product retrieval layer** for ecommerce.

A retailer sends us their catalog (or incremental syncs) and their shoppers' search queries. We return:

1. A structured interpretation of what the shopper meant.
2. Ranked products from *that retailer's* catalog.
3. A short explanation suitable for UI.
4. Analytics that turn repeated messy queries into catalog and synonym opportunities.

The retailer keeps their storefront, cart, checkout, and (if they want) their existing search engine.

---

## What Khoj is not

| Not this | Why |
| --- | --- |
| An AI shopping chatbot | Chat is a UI. The value is understanding + retrieval + insights. Chatbots also train buyers to expect a different product than search infrastructure. |
| "AI tells you the name" | Naming is a side effect. The job is finding the product and improving the catalog. |
| A full ecommerce platform | We will lose if we compete with Shopify. |
| A merchandising suite that replaces Algolia / Constructor / Unbxd | Those vendors win on ranking, personalization, and enterprise process. We win on articulation-gap understanding and vocabulary intelligence, and we can sit in front of them. |

---

## North-star experience

**For the shopper**

They type the way they think. They see:

> We think you're looking for **Utensil Basket**  
> Also known as Dish Basket, Bartan Basket, Utensil Holder  
> Based on: "tokri" + "bartan rakhne" + kitchen context

Then they see the right products. Fast. No conversation required.

**For the retailer**

They see that 327 people searched some variant of "bartan rakhne wali tokri", Khoj mapped it to utensil basket, and the catalog title is "Stainless Steel Kitchen Organizer." They get a concrete action: add synonyms, or retitle, or create a missing category.

---

## Product surfaces

### 1. Intent API (core)

`POST /api/search` and, later, a dedicated `POST /api/understand`.

Input: raw query + optional catalog scope.  
Output: intent, canonical product, synonyms, confidence, ranked products, explanation.

This is what an external store integrates.

### 2. Demo storefront (proof)

Ghar — a realistic home and kitchen shop. Exists so a human can *feel* the difference in under sixty seconds.

### 3. Compare mode (sales)

Same query, two result sets: lexical vs Khoj. This is how we sell to a PM who is tired of slideware.

### 4. Insights (B2B wedge)

Vocabulary gaps, zero-result queries, low-confidence queries, inferred intents, click and cart events.

Long-term this can outlive any particular retrieval algorithm. Retailers pay for demand they cannot see today.

---

## Design principles

1. **Search, not chat.** The primary UI is a search box.
2. **Explain briefly.** One canonical name, a few synonyms, one short "based on" line. No essays.
3. **Catalog is source of truth.** We never invent products. We only interpret queries and retrieve.
4. **Hybrid, not vector-only.** Exact brand/SKU matches must still win.
5. **Provider-agnostic AI.** OpenAI is the first provider, not the architecture.
6. **Integration over replacement.** A retailer should be able to use Khoj only as a query rewriter in front of existing search.
7. **India-first language, globally useful mechanics.** The first catalog and eval set are Indian home/utility. The system must not be a hardcoded Hindi dictionary.

---

## 3-year shape (directional, not a promise)

- **Year 0 (now):** Prove articulation-gap retrieval on a realistic catalog. Demo + API + insights.
- **Year 1:** 5–15 design-partner mid-market stores. Shopify/Woo plugin or a 1-day API integration. Measurable drop in zero-results on vernacular/purpose queries.
- **Year 2:** Multi-language India (ta, te, bn romanized). Image search. Insights product that merchandisers open weekly.
- **Year 3:** The vocabulary graph — how people name products across regions — becomes a data asset other search engines do not have.

If year 1 does not produce measurable search-quality lift on live catalogs, we do not deserve year 2.
