# Eval notes

Live pass against `http://localhost:3001` on 2026-08-14, with `OPENAI_API_KEY` loaded and the $5 platform cap armed. Full `npm run eval` (120 queries) was **not** run — remaining budget is comfortable, but the plan forbids burning the cap on a looped eval. Quality is judged from the required live queries plus the budget unit test.

## Phase A live checks

| # | Check | Result |
| --- | --- | --- |
| 1 | `GET /api/health` | `ai: configured`, 5000 products, spend started at $0 |
| 2 | `bartan rakhne wali tokri` traditional | **0 results** |
| 2 | same query Khoj | utensil-basket family (Prestige Countertop Dish Crate) + explanation |
| 3 | bottle brush (Hinglish) | bottle brush → Gala Narrow Neck Cleaner |
| 3 | wet toothbrushes | toothbrush holder → Prayag Bathroom Toothbrush Caddy |
| 3 | charger falling off table | cable clip → boAt Desk Edge Cord Holder |
| 4 | `usb c cable` | USB-C cable intent; top results are Braided Data Cable SKUs (cables subcategory) |
| 5 | PDP click + add to cart | `/api/events` click and `add_to_cart` recorded; `/admin` shows searches and AI spend |
| 6 | Budget breaker | `npm run test:budget` passed (inject spent=$4.51, no live OpenAI) |

Spend after the live pass: **~$0.0014 / $5**, ~20 AI calls, remaining ~$4.999. Intent cache kept repeated demo queries from re-billing.

## Phase B / C live checks

| Check | Result |
| --- | --- |
| Signup | 50 free credits |
| Create key | `khoj_…` secret shown once |
| `POST /api/v1/search` without key | **401** |
| `POST /api/v1/search` `roti garam rakhne wala dabba` | roti box / thermal bread casserole, credits **50 → 49** |
| `POST /api/v1/understand` | refrigerator shelf liner + rewrite, credits **49 → 48** |
| `GET /api/v1/usage` | credits 48, searches 1, ledger 3 |
| `POST /api/catalog/products` | **401** |
| Checkout without Stripe | **503** `PAYMENTS_UNAVAILABLE`; Buy button reads “payments not configured” |
| Admin grant | `POST /api/admin/credits` with `ADMIN_SECRET` tops up the ledger |
| Zero credits | `POST /api/v1/search` → **402** `INSUFFICIENT_CREDITS` |
| Revoked key | **401** |

## What this proves

Traditional Hinglish is empty. Khoj expands to catalog English and retrieves the utensil-basket family. That is the sales gap. Platform spend stayed in cents. A stranger can sign up, mint a key, and curl the same engine. Customer credits are a separate meter from the $5 OpenAI cap.

Do not "fix" the zero-result Hinglish traditional path by writing vernacular onto products.
