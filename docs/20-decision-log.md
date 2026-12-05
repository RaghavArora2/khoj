# Decision Log

Record only decisions that constrain the product or architecture. Newest first.

---

## 2026-08-14 — Env admin password always signs in

**Decision:** `ADMIN_EMAIL` + `ADMIN_PASSWORD` authenticate even if that user already exists without a hash (magic-link signup) or with a stale hash. `/login` shows the password form first; email link stays as an alternative.

**Why:** Bootstrap only created the admin when missing. An existing row was promoted to `admin` and left without a matching password, so env creds failed. Founders could not reach `/ops`.

---

## 2026-08-14 — Email magic link, not SMS OTP

**Decision:** Console sign-in is an email magic link. Password stays as a fallback. SMS OTP is not in the product.

**Why:** Real Indian SMS needs DLT registration and a paid gateway (MSG91, Twilio, etc.). Trial credits run out. Email can be free locally (link shown in the UI) and on Resend’s free tier in production. No new backend.

---

## 2026-08-14 — No public demo shop

**Decision:** Remove the public Ghar storefront (`/ghar`, compare, cart). Old URLs redirect to `/try`. The Mongo sample catalog stays for `/api/search` interpret + confirm. Consumer proof is live listings on Find products, not a fake shop.

**Why:** People came to find things. A second storefront next to Amazon/Flipkart links looked like a second product. Keyword-vs-Artha compare was a sales artifact, not something shoppers needed.

**Revisit:** First real retailer catalog lands through `/api/v1/catalog/products`, not by rebuilding a sample shop.

---

## 2026-08-14 — One public brand; demo shop is Artha

**Decision:** User-facing name is Artha everywhere. `/ghar` is labeled **Demo shop** (same dark type, saffron, header). “Ghar” and “Khoj” stay in code and ops. Consumer copy talks to the person searching first.

**Why:** A cream Ghar store next to a black Artha site read as two products. People came to find things, not to learn our internal names.

---

## 2026-08-14 — /try recommends live reviewed listings

**Decision:** After interpret, `/try` calls OpenAI web search (behind `AiProvider.recommendProducts`) and only keeps https product URLs we can validate (Amazon `/dp/`, Flipkart `/p/`, etc.). Results cache 24h. Ratings come from the live page or are omitted. Store-wide search links stay as a fallback, not the primary result.

**Why:** Opening `amazon.in/s?k=…` is not a recommendation. Inventing SKUs is worse. Web search plus URL checks is the honest “best reviewed” path without scraping app APIs.

---

## 2026-08-14 — /try is live stores; Ghar is the demo catalog

**Decision:** Guest `/try` understands the query, asks “is this what you meant?”, then shows clickable Blinkit / Zepto / Instamart / bigbasket / Amazon / Flipkart searches. It does not show Ghar SKUs, stock photos, or invented rupees. Ghar stays at `/ghar` to prove traditional vs Khoj on one catalog. We still cannot display those apps’ cart prices.

**Why:** Mixing a generated demo grid into a “check Zepto” flow made the product look fake. Two jobs, two surfaces.

---

## 2026-08-14 — Journal over a content mill

**Decision:** Eight long, cluster-mapped essays at `/blog`. Technical SEO (sitemap, robots, schema, OG, canonicals) ships in-app. Founder link-building and Search Console live in `docs/30-seo-playbook.md`. We will not generate dozens of thin posts or stuff vernacular into the catalog for SEO.

**Why:** Rank for problem language (zero results, Hinglish, Algolia synonyms, vocabulary gap), not “ecommerce search.” The durable loop is useful writing + a working `/try`. Spam is how this category dies.

---

## 2026-08-14 — Live store links, not invented Zepto prices

**Decision:** Compare rows for Blinkit, Zepto, Instamart, bigbasket, and Amazon are public search URLs for the product family name. Only Ghar shows an in-app price (our catalog). We do not scrape those apps, call unofficial “grocery APIs,” or invent rupee amounts.

**Why:** ChatGPT “has the link” because it web-searches and returns a URL — not because Zepto publishes a developer price API. Those platforms are pincode-gated and have no public catalog API. Unofficial wrappers are scrapers. Showing fake INR next to real brand names is worse than a live handoff.

**Revisit:** If a retailer or licensed feed gives us authenticated prices, render those amounts and keep the link as fallback.

---

## 2026-08-14 — Guest terminal, confirm cache, seeded retailer compare

**Decision:** Anonymous `/api/search` (Ghar + `/try`) may call the intent model at most 10 times per IP-hour (`GUEST_MODEL_SEARCHES_PER_HOUR`). Signed-in users and `/api/v1/*` are unchanged. After a shopper confirms “this is what I wanted,” that normalized query maps to a product/intent in Mongo and later lookups use source `confirmed` — no OpenAI interpret or embed.

**Why:** Guests should be able to search without an account, but a public box must not burn the $5 OpenAI cap. Confirmed mappings are learned from real funnel answers, not hardcoded hero queries.

**Revisit:** Raise the guest cap only after spend is stable.

---

## 2026-08-14 — Public brand Artha; four surfaces

**Decision:** Working customer name is **Artha** (meaning). Code, API prefix `khoj_`, and engine stay Khoj until a final rename. IA matches Algolia/Stripe/ElevenLabs:

- `/` marketing + `/docs` public
- `/dashboard` signed-in console
- `/ops` founder admin (role=admin)
- `/ghar` shopper demo, no console links

**Why:** Mixing docs, analytics, and account into the Ghar header made a storefront look like an admin panel. Shoppers should never see those. Founders need a live traffic desk.

---

## 2026-08-14 — Sellable v1 is keyed; Ghar stays open

**Decision:** `/api/v1/*` requires `Authorization: Bearer khoj_...`. Ghar `/api/search` stays unauthenticated. Old `/api/catalog/*` writes return 401.

**Why:** An ecommerce PM can curl the same engine the demo uses. A public deploy cannot be catalog-poisoned. The sales floor never asks a shopper to log in.

---

## 2026-08-14 — Platform OpenAI cap vs customer credits

**Decision:** Two meters. Platform OpenAI spend hard-stops at a $4.50 cutover under a $5 cap. Customer credits apply only to `/api/v1/*`. Ghar stays free.

**Why:** The Wellnessz OpenAI key must not run away. The sales demo must not die because a stranger bought credits.

---

## 2026-08-14 — Stripe env-gated, no Wellnessz payment secrets

**Decision:** Checkout is Stripe-shaped and waits for the founder's own keys. Do not copy Wellnessz Razorpay/Stripe secrets.

**Why:** Those keys belong to other products. Admin grant covers demos until Stripe is configured.

---

## 2026-08-14 — Local cosine vectors, not Atlas-required

**Decision:** Store embeddings on product documents. Rank with in-process cosine behind a `VectorStore` interface.

**Why:** 5,000 × 1536 floats is small. Atlas Vector Search adds account, index, and deploy complexity before we have quality.

**Revisit:** When a catalog exceeds ~100k SKUs or we need ANN.

---

## 2026-08-14 — Single Next.js app, no Express process

**Decision:** UI and API in one Next.js app. Domain logic in `src/server`.

**Why:** One developer, Vercel-compatible, fewer processes. Services are still isolated.

**Revisit:** If a retailer wants a standalone API cluster.

---

## 2026-08-14 — Do not cheat the catalog with vernacular fields

**Decision:** Product `searchableText` is commercial English. Hinglish lives in queries, eval labels, and generated synonyms from the intent model — not pre-written on every SKU.

**Why:** Otherwise traditional search looks fine and the MVP proves nothing.

**Revisit:** Real retailers may later *choose* to write those synonyms back. That is the insights product.

---

## 2026-08-14 — Default search is Khoj; compare is a demo tool

**Decision:** "I don't know what it's called" is the default search experience, not a hidden mode. Traditional vs Khoj is `/compare` plus a results toggle.

**Why:** The consumer product is understanding. The sales product is the gap.

---

## 2026-08-14 — No chatbot

**Decision:** Search box + explanation banner. No conversational agent in V1.

**Why:** Wrong category, slower UX, muddies the B2B pitch.

---

## 2026-08-14 — India-first wedge, not India-only product

**Decision:** First catalog, copy, and eval are Indian home/utility + Hinglish. Architecture stays language-agnostic.

**Why:** Acute problem + reachable mid-market. Articulation gap exists globally.

---

## 2026-08-14 — Insights are in the MVP

**Decision:** Ship `/admin` with vocabulary opportunities, not only a shopper UI.

**Why:** Without this we are a novelty search box. With it we have a B2B artifact.

---

## 2026-08-14 — Open API, no auth

**Decision:** No API keys in MVP.

**Why:** Speed. **Risk:** a public deploy can be written to. Catalog writes must be locked before any public host.

---

## 2026-08-14 — Template catalog, not 5,000 LLM products

**Decision:** Generate SKUs from product families (brands, materials, colors, price jitter). Embed at seed if a key exists.

**Why:** Cost, determinism, speed. LLM is for query understanding, not catalog fiction at scale.

---

## 2026-08-14 — Positioning: layer, not Algolia killer

**Decision:** Primary long-term integration is understand + optional retrieve. We will not market "replace your search platform."

**Why:** Replacement sales are long and we lose to incumbents on personalization. A layer can sit in front of them.

---

## 2026-08-14 — Product name: Khoj / demo store: Ghar

**Decision:** Engine and company-facing name is **Khoj**. Demo retailer is **Ghar**.

**Why:** Khoj = search/discovery. Ghar = the household catalog where articulation-gap queries are natural. Two names keep "infrastructure" and "storefront proof" distinct.
