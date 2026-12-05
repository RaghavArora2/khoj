# Khoj

Natural-language product discovery for ecommerce.

Shoppers describe products by purpose, appearance, and vernacular language. Catalogs use commercial names. Khoj interprets the query, retrieves from the retailer's catalog, and shows merchandisers the vocabulary gap.

The consumer surface is **Find products** at `/try`. Retailers call the same engine on `/api/v1`.

This is not a shopping chatbot.

---

## Product thesis

We help ecommerce search understand what customers mean, even when they do not know what the product is called.

Read `docs/00-product-brief.md` first. Architecture starts at `docs/09-technical-architecture.md`.

---

## Quick start

```bash
cp .env.example .env.local
docker compose up -d mongo
npm install
npm run seed
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) (or the port Next prints if 3000 is taken).

`OPENAI_API_KEY` is required for a serious Khoj demo. Without it the app still runs; Hinglish purpose queries will look like traditional search (often zero results). That is honest, not a bug. Put the key in `.env.local`, then restart `npm run dev`. Re-run `npm run seed` if you want product embeddings.

---

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Next.js local server |
| `npm run seed` | Generate ~5,000 products |
| `npm run eval` | Benchmark ≥100 natural-language queries |
| `npm run build` | Production build |

---

## Docs

See `/docs`. Implementation status lives in `docs/19-implementation-plan.md`.
