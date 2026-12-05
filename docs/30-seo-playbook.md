# SEO playbook — what you must do

The site now has a journal, sitemap, robots, Open Graph image, article + FAQ schema, and canonicals. **Google will not rank a localhost box.** Everything below is on you. Do it in this order.

---

## 1. Ship a real URL (day 0)

1. Buy a domain. Prefer a clean one (`getartha.com`, `artha.dev`, whatever you actually own). Do not launch on a random Vercel subdomain if you can avoid it.
2. Deploy (Vercel is fine). HTTPS only.
3. Set in production env:
   - `NEXT_PUBLIC_SITE_URL=https://your-domain.com` (no trailing slash)
4. Redeploy after that env exists so `sitemap.xml`, `robots.txt`, and `metadataBase` are not `localhost`.
5. Open these and confirm they are your domain, not localhost:
   - `https://your-domain.com/sitemap.xml`
   - `https://your-domain.com/robots.txt`
   - `https://your-domain.com/blog`

Until this is done, none of the writing can rank.

---

## 2. Google Search Console (day 0–1)

1. [search.google.com/search-console](https://search.google.com/search-console) → Add property → URL prefix → `https://your-domain.com`.
2. Verify. Easiest: HTML tag. Copy the content token into `NEXT_PUBLIC_GSC_VERIFICATION` and redeploy. Or use the DNS TXT record at your registrar (cleaner long-term).
3. Sitemaps → add `https://your-domain.com/sitemap.xml` → submit.
4. URL inspection → inspect `/`, `/blog`, `/product`, `/try`, `/docs` → **Request indexing**.
5. Repeat for each journal URL after they go live (`/blog/...`).

Bing: [webmaster.bing.com](https://www.bing.com/webmasters) → import from GSC. Cheap extra index.

---

## 3. Analytics (day 1)

Pick one. Do not install three.

- **Plausible or Umami** if you want simple, privacy-respecting counts.
- **GA4** if you want what agencies expect.

You still need to paste the snippet or env key yourself. We did not hardcode a tracking ID. After it is live, mark these as conversions:

- Signup (`/signup` success)
- Guest search on `/try` (event if you add one later)
- Docs → API key click

---

## 4. What already ranks us (do not redo)

Already in the product:

- Unique titles + meta descriptions on marketing, docs, journal
- Canonicals
- `/sitemap.xml` and `/robots.txt` (dashboard, ops, API disallowed)
- Article JSON-LD + FAQ schema on every journal post
- SoftwareApplication schema on marketing pages
- Generated Open Graph image
- Internal links: journal ↔ try ↔ docs ↔ product
- `public/llms.txt` for AI crawlers

Do **not** buy a “500 blog posts” package. Do **not** stuff Hinglish into product titles. Do **not** spin the same article 12 ways.

---

## 5. The keyword map (write to this, not to vibes)

We already published one strong URL per cluster. Your job is to earn links and add **only** when you have a new story.

| Cluster | Live URL | People who search this |
| --- | --- | --- |
| Articulation gap | `/blog/articulation-gap-ecommerce-search` | PMs who know shoppers “can’t find it” |
| Zero results | `/blog/zero-results-rate-ecommerce` | Search owners with a red dashboard |
| Hinglish / India | `/blog/hinglish-ecommerce-search` | India ecommerce, vernacular |
| Keep Algolia | `/blog/algolia-synonyms-vs-query-understanding` | Teams who already pay Algolia |
| PIM vs shopper words | `/blog/catalog-vocabulary-gap` | Merchandisers |
| Job / purpose language | `/blog/purpose-language-product-search` | Discovery / home / kitchen |
| Search KPIs | `/blog/ecommerce-search-quality-metrics` | Heads of product |
| Vectors aren’t enough | `/blog/semantic-search-not-enough-vernacular` | “just add semantic” RFPs |

Head terms like “ecommerce search” are a waste of money to chase on day one. These mid-intent phrases are how a 10-person retailer finds you.

---

## 6. Links you have to earn (week 1–4)

Google needs other sites to mention you. Write these as a checklist. No PBNs. No “guest post $50.”

**Profiles (same bio, same domain, do them all):**

- [ ] LinkedIn company page + your personal LinkedIn (pin the articulation-gap post)
- [ ] X / Twitter profile with the domain
- [ ] GitHub org/repo README pointing at `/docs` and `/blog`
- [ ] Product Hunt (when the demo is not embarrassing — Ghar + compare + one journal post)
- [ ] Indie Hackers intro
- [ ] Wellfound / AngelList if you want inbound talent too

**Communities (one useful comment, then the link if it fits — never spam):**

- [ ] Reddit: r/ecommerce, r/IndiaStartups, r/SEO, r/webdev — only when someone asks about search/zero results
- [ ] Indian operator Slack/WhatsApp groups you already sit in
- [ ] Algolia / Shopify community forums: “we keep Algolia, here’s the layer” — matches the post

**Digital PR (real work):**

- [ ] Email 10 ecommerce PMs you know: “run this query on your store, then on `/try`.” That is the demo. Ask for a quote if it hurts.
- [ ] One founder essay on LinkedIn that is **not** a copy-paste of the blog. Link the blog at the end.
- [ ] Offer a 20-minute teardown of a retailer’s search logs. The teardown becomes the next journal post (anonymized).

---

## 7. Cadence after launch

- **One journal post every 2 weeks**, not daily slop. Next good topics (only if you have a story):
  - “We read 10,000 Ghar queries” (once you have real logs)
  - A named retailer teardown (with permission)
  - Hindi-script queries vs Hinglish (separate post, do not mash into the live one)
  - How confirmation rate moved spend
- Refresh the eight live posts when you have new numbers. Change `updated`. Google likes living pages.
- Screenshot Ghar compare and add it to the articulation-gap post when you have a clean capture.

---

## 8. On-page hygiene you still own

- [ ] Favicon + apple touch icon that is not the Next default
- [ ] Lawyer pass on `/legal/privacy` and `/legal/terms` before you take money
- [ ] About page: real names, city, a face, a contact email. Anonymous SaaS ranks worse and converts worse.
- [ ] One English + one Hinglish short demo video (YouTube). Embed later. YouTube is a second search engine.
- [ ] Google Business is optional (B2B SaaS). Skip unless you have an office you want on Maps.

---

## 9. What will get you penalized or ignored

- Buying backlinks or spinning 40 AI posts a week
- Stuffing vernacular into the Ghar catalog so traditional search “wins”
- Inventing Zepto/Blinkit prices and calling it data
- Hardcoding hero queries in the engine
- Changing the public name every week (pick Artha or change it once, then stop)
- Indexing `/dashboard` and `/ops` (already disallowed — do not “open” them)

---

## 10. After 30 days, look at GSC

In Search Console → Performance:

- Which journal query got impressions? Double down (internal links + a follow-up post).
- Which URL got impressions and zero clicks? Rewrite the title/description only — not the whole essay.
- Coverage errors: fix `NEXT_PUBLIC_SITE_URL` first. Most “sitemap 404” is a wrong host.

If you have zero impressions after 30 days, the problem is **no domain / no GSC / no links**, not “we need 50 more blogs.”
