# The Problem

## Shoppers do not search the way catalogs are written

Ecommerce catalogs are written by merchants, brand managers, and procurement teams. They use commercial names, materials, and SKU language:

- Stainless Steel Kitchen Organizer
- Polypropylene Refrigerator Mat
- Adhesive Utility Hook
- Insulated Roti Server

Shoppers search the way they talk:

- "woh tokri jisme bartan rakhte hain"
- "fridge ki shelf pe bichane wali sheet"
- "chipakne wala hook bathroom ke liye"
- "roti garam rakhne wala dabba"
- "something to keep my wet toothbrushes"
- "charger ko table se girne se rokne wala"

The shopper has a clear intent. The catalog has the product. The words do not overlap. Search fails.

This is the **articulation gap**: the distance between how a person describes a need and how a retailer titled the SKU.

---

## Why keyword search fails here

Traditional ecommerce search is lexical. It tokenizes the query and looks for those tokens in title, brand, and (sometimes) description.

That works when the shopper already knows the catalog term:

- `iphone 15`
- `surf excel 1kg`
- `milton bottle`

It collapses when the query is:

| Failure mode | Example | What the catalog says |
| --- | --- | --- |
| Vernacular name | bartan tokri | utensil basket |
| Purpose, not noun | something to keep wet toothbrushes | toothbrush holder |
| Physical description | chipakne wala hook | adhesive wall hook |
| Context + action | kapde sukhane ka hook | clothes drying hook |
| Problem statement | charger girne se rokne wala | cable clip / cord organizer |
| Code-mixed grammar | woh chhota brush jisse bottle ke andar clean karte hain | bottle cleaning brush |

Spell correction and manual synonym lists help the first row. They do not systematically solve purpose, context, or problem-shaped queries.

---

## This is not only an India problem — India makes it acute

Articulation-gap queries exist everywhere. English-speaking shoppers also say "the thing that stops my cutting board from sliding."

India concentrates the problem:

1. **Code-mixing is normal.** Flipkart reported that about **21% of search queries** on their platform were Hinglish — Hindi words in Latin script mixed with English ([SIGIR eCom 2022](https://sigir-ecom.github.io/ecom22Papers/paper_293.pdf)).
2. **Catalogs are still mostly English.** Brands, importers, and marketplace sellers title products for SEO and wholesale, not for how a Hindi-speaking household refers to the object.
3. **Romanization is inconsistent.** `tokri`, `tokari`, `tokri`, `bartan`, `bartan`, `bartan`. Manual synonym tables do not keep up.
4. **New internet users search like they speak.** They do not know the "correct" product keyword. They describe the job to be done.

Flipkart built an in-house code-mix translation model and shipped it to production. That is evidence the problem is large enough for a public-market retailer to staff. It is also evidence that mid-market retailers will not build this themselves.

---

## The business cost

Search is not a nice-to-have. On most ecommerce sites it is a primary conversion path.

When search fails:

- **Zero-result rate rises.** The shopper sees an empty grid and leaves or browses randomly.
- **Search-to-click falls.** Results appear but are irrelevant (wrong "basket", random "hook").
- **Add-to-cart from search falls.**
- **Merchandisers cannot see demand.** The query "bartan tokri" never matches a SKU, so it never shows up as "people want utensil baskets."
- **Catalog language stays wrong.** Titles remain optimized for Google, not for on-site speech.

The hidden cost is informational. Every failed vernacular query is a labeled example of how customers talk. Most stacks throw that signal away.

---

## Why "just add semantic search" is incomplete

Vector search helps. It can match "running shoes" to "sneakers." It is weaker when:

- The query is a full spoken sentence in mixed language.
- The important signal is a *use case*, not a near-synonym.
- The retailer needs an explanation they can act on ("add these synonyms").
- The retailer already paid for Algolia / Elastic and will not rip it out.

Semantic similarity without an explicit intent layer also tends to retrieve "kind of related" products (any basket, any hook) instead of the canonical product type.

Khoj treats **intent extraction** as a first-class step, then retrieves, then explains, then learns the vocabulary gap.

---

## Problem we are *not* solving in the MVP

- Replacing a retailer's entire search stack
- Personalized ranking from years of clickstream
- Visual search from photos
- Voice checkout
- Conversational multi-turn shopping agents
- Solving fashion fit, grocery replenishment, or electronics spec search as the first wedge

Those are real problems. They are not the proof we need first.

---

## Problem statement we will hold ourselves to

> Can messy human language — especially purpose-based and vernacular descriptions — be converted into useful product discovery significantly better than ordinary keyword search, and can we show the retailer *what language their customers used*?
