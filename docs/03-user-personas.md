# User Personas

Khoj has two users in the same product: the shopper who types, and the retailer who integrates and acts on insights.

---

## 1. Ananya — household shopper

**Who:** 29, Bengaluru / Indore / Lucknow. Orders home and kitchen goods on quick commerce and D2C sites. Speaks Hindi at home, types in Hinglish.

**Job to be done:** Find the object she can picture, quickly, on her phone.

**Behaviors:**

- Searches in fragments and spoken sentences, not SEO keywords.
- Does not know or care about the commercial name.
- Abandons after one bad result page.
- Will tap a result if the picture matches the job ("yes, that tokri").

**Success:** The first screen of results contains the thing she meant, with a short confirmation that the site understood her.

**Frustration with status quo:** Empty results, or a wall of unrelated "baskets" and "holders."

---

## 2. Rohan — ecommerce product manager (buyer)

**Who:** PM at a 50–400 person Indian D2C or regional general-merchandise store. Owns on-site search. Already has Shopify, Woo, or a custom stack. Maybe Algolia on the cheapest plan.

**Job to be done:** Reduce zero-result searches and raise search-to-cart without a six-month platform migration.

**Behaviors:**

- Evaluates vendors with a live demo, not a whitepaper.
- Cares about integration time, latency, and whether merchandisers can use the output.
- Will not rip out checkout or catalog tools.
- Needs a before/after he can show the founder.

**Success:** A side-by-side on *his* messy queries, plus a dashboard that names the synonym gaps.

**Frustration with status quo:** Enterprise search quotes, synonym spreadsheets, and "semantic search" that still dies on Hinglish purpose queries.

---

## 3. Meera — merchandiser / catalog owner

**Who:** Owns titles, categories, and on-site merchandising. Not an engineer.

**Job to be done:** Understand what customers are trying to buy and fix the catalog so search and browse work.

**Behaviors:**

- Thinks in categories and best-sellers, not embeddings.
- Will add synonyms if the recommendation is specific and frequent.
- Ignores dashboards that only show vanity charts.

**Success:** "327 searches for bartan tokri → utensil basket → current title is Kitchen Organizer → add these three synonyms."

---

## 4. Dev — storefront engineer (integrator)

**Who:** One of two engineers at the retailer, or a freelance Shopify partner.

**Job to be done:** Wire search to Khoj in a day without destabilizing production.

**Behaviors:**

- Wants a single POST, typed JSON, and a sandbox catalog.
- Needs a kill switch back to legacy search.
- Cares about p95 latency and what happens when the LLM is down.

**Success:** Drop-in API, documented failure modes, no new infrastructure on his side.

---

## Anti-personas (do not design the MVP for them)

- **Enterprise search architect at Flipkart/Amazon.** They will build or buy differently. Use their papers as evidence, not as a sales motion.
- **Shopper who wants a chatty personal shopper.** Out of scope.
- **Fashion shopper solving fit.** Different problem.
- **Our own engineering vanity.** If a screen exists only to show that we used vectors, delete it.
