# Deployment

## Local (default)

1. Copy `.env.example` → `.env.local`
2. Start Mongo: `docker compose up -d mongo`
3. `npm install`
4. `npm run seed` (embeddings skipped if no `OPENAI_API_KEY`)
5. `npm run dev`
6. Open `http://localhost:3000`

The app must boot even without an OpenAI key. Khoj mode degrades to fallback intent; traditional search still works. A serious demo needs the key.

---

## Docker

`docker-compose.yml` runs MongoDB 7. Optional later: a web service. For MVP, Next.js stays on the host for faster iteration.

---

## Environment

```text
MONGODB_URI=mongodb://127.0.0.1:27017/khoj
OPENAI_API_KEY=
OPENAI_INTENT_MODEL=gpt-4o-mini
OPENAI_EMBEDDING_MODEL=text-embedding-3-small
```

---

## Hosted (later, not required to start)

| Piece | Likely target |
| --- | --- |
| Next.js | Vercel |
| Mongo + optional vectors | MongoDB Atlas |
| Secrets | Vercel env |

Atlas Vector Search is an adapter behind `VectorStore`, not a launch blocker.

---

## Seed on a fresh environment

`npm run seed` is idempotent by SKU. It builds ~5,000 products from families in `data/`. Re-run safe.

`npm run eval` requires a seeded DB and (for honest numbers) an API key.

---

## Health

`GET /api/health` — use this before a demo.
