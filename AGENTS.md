# Khoj — agent notes

Public brand: **Artha**. Engine/code: **Khoj**. Consumer surface: `/try` (Find products). There is no public demo shop.

Artha is natural-language product discovery infrastructure.

Read `docs/00-product-brief.md` and `docs/20-decision-log.md` before changing product shape.

## Do not

- Hardcode example queries (utensil basket, etc.) in search or intent logic
- Stuff Hinglish into every product `searchableText` to win the demo
- Add a chatbot UI
- Introduce Redis, Kafka, Kubernetes, or a second backend
- Rebuild a public sample storefront

## Do

- Keep AI behind `AiProvider`
- Keep ranking in `RankingService`
- Use `/api/search` from Find products — no private backdoor
- Update `docs/20-decision-log.md` for architectural changes

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
