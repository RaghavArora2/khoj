# Artha roadmap

One brand: **Artha**. Consumer surface: `/try`. The engine in code is Khoj. There is no public demo shop.

---

## Done

| What | Where | For whom |
| --- | --- | --- |
| Understand messy / Hinglish / “job” queries | Engine | Everyone |
| Find products: interpret + well-reviewed live listings | `/try` | People shopping |
| Confirm “is this what you meant?” and remember it | `/try` | Saves OpenAI spend |
| Guest rate limit (model lookups / hour) | `/api/search`, `/api/recommend` | Your $5 cap |
| Live store search fallback (Blinkit, Zepto, Instamart, Amazon, Flipkart, bigbasket) | `/try` | Browse if no PDP |
| Pincode on `/try` | `/try` | Prefer listings for that city |
| Save / share a result | `/try` | Come back to a search |
| Hindi UI chrome | header + `/try` | Labels; engine already handles Hinglish |
| Favicon | site | Looks finished |
| Marketing site, journal, sitemap, schema | `/`, `/blog`, `/sitemap.xml` | SEO + story |
| v1 API + credits + signup | `/docs`, `/dashboard` | Stores |
| Founder ops (traffic, users, insights) | `/ops` | You |
| OpenAI spend cap | env | You |
| Email magic link | `/login`, `/signup` | Console |

**Honest limits already in the product**

- We do **not** show live Zepto/Blinkit cart prices (no public API).
- Live picks are real product **pages** with public reviews (mostly Amazon / Flipkart).
- Pincode localizes the lookup and the city hint. Stores still ask for the pin on their site.
- We did not invent a first retailer catalog. That waits on a real merchant + `/api/v1`.

---

## You need to do (blocked on you)

Do these before asking for more product. Detail for SEO is in `docs/30-seo-playbook.md`.

**Ship**

- [ ] Buy a domain and deploy (Vercel is fine)
- [ ] Set `NEXT_PUBLIC_SITE_URL=https://your-domain.com`
- [ ] Seed the catalog on that server (`npm run seed`) so interpret/confirm has products to learn from
- [ ] Confirm `/try` live picks work with your OpenAI key (web search must be allowed on that key)
- [ ] Put a real face and email on About

**Trust and money**

- [ ] Google Search Console + submit `/sitemap.xml` + request indexing
- [ ] One analytics tool (Plausible, Umami, or GA4) — we did not hardcode a tracker
- [ ] `NEXT_PUBLIC_GSC_VERIFICATION` if you use the HTML tag
- [ ] Your own Stripe keys if you want paid credits (do not copy another product’s secrets)
- [ ] Lawyer pass on `/legal/privacy` and `/legal/terms` before you take money

**Demand**

- [ ] LinkedIn / X / GitHub with the same domain
- [ ] 10 people you know: “type this on `/try`”
- [ ] Do **not** buy backlinks or 40 AI blogs a week

---

## Next (we can build when you ask)

1. **First retailer pilot** — their catalog via `/api/v1`, not a sample shop

---

## Later (do not start now)

- Licensed price feeds from a data vendor or a retailer contract
- Official Blinkit/Zepto/Instamart partner APIs (only if they give you one)
- Replacing Algolia for a customer
- Chatbot
- Redis / Kafka / a second backend
- App Store / Play Store
- Stuffing Hinglish into every product title to “win” the demo
- Rebuilding a public demo storefront

---

## How to choose the next week

If nobody outside you has used `/try` on a real domain, **do the “You need to do” list**.  
If they have, and they bounce on empty picks, **check the OpenAI key + cache**, then pincode.  
If a store wants to pay, **v1 catalog sync + their API key** — not more marketing pages.
