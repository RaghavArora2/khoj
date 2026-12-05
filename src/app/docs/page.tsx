import type { Metadata } from "next";
import { BRAND } from "@/lib/brand";

export const metadata: Metadata = {
  title: "API documentation",
  description:
    "Artha v1 API: search, understand, events, catalog, usage. Bearer khoj_ keys. Keep the storefront. Send the query.",
  alternates: { canonical: "/docs" },
};

export default function DocsPage() {
  return (
    <article className="space-y-14 px-5 py-12 md:px-16">
      <div>
        <p className="text-xs uppercase tracking-[0.16em] text-saffron">Documentation</p>
        <h1 className="font-display mt-3 text-4xl md:text-5xl">Keep the storefront. Send the query.</h1>
        <p className="mt-4 max-w-2xl text-bone/70">
          Public reference — no login. Keys live in the console after signup. 50 free credits.
        </p>
      </div>

      <section id="auth" className="scroll-mt-8">
        <h2 className="font-display text-3xl">Authentication</h2>
        <p className="mt-3 text-sm text-bone/70">
          All <code className="text-saffron">/api/v1/*</code> routes need{" "}
          <code>Authorization: Bearer khoj_...</code>. Missing key → 401. Zero credits → 402.
          Platform AI cap → 429.
        </p>
      </section>

      <section id="search" className="scroll-mt-8">
        <h2 className="font-display text-3xl">Search</h2>
        <pre className="mt-4 overflow-x-auto bg-[#1a1a1a] p-5 text-[13px] leading-7">
{`curl -X POST $HOST/api/v1/search \\
  -H "Authorization: Bearer khoj_..." \\
  -H "Content-Type: application/json" \\
  -d '{"query":"bartan rakhne wali tokri","limit":8}'`}
        </pre>
      </section>

      <section id="understand" className="scroll-mt-8">
        <h2 className="font-display text-3xl">Understand</h2>
        <p className="mt-3 text-sm text-bone/70">
          Intent + rewritten terms. No retrieval. The wedge if you already have Algolia.
        </p>
        <pre className="mt-4 overflow-x-auto bg-[#1a1a1a] p-5 text-[13px] leading-7">
{`curl -X POST $HOST/api/v1/understand \\
  -H "Authorization: Bearer khoj_..." \\
  -H "Content-Type: application/json" \\
  -d '{"query":"charger ko table se girne se rokne wala"}'`}
        </pre>
      </section>

      <section id="events" className="scroll-mt-8">
        <h2 className="font-display text-3xl">Events</h2>
        <p className="mt-3 text-sm text-bone/70">
          POST /api/v1/events with searchId, productId, eventType: click | add_to_cart. No credit.
        </p>
      </section>

      <section id="catalog" className="scroll-mt-8">
        <h2 className="font-display text-3xl">Catalog</h2>
        <p className="mt-3 text-sm text-bone/70">
          POST /api/v1/catalog/products. Old unauthenticated /api/catalog/* writes are locked.
        </p>
      </section>

      <section id="usage" className="scroll-mt-8">
        <h2 className="font-display text-3xl">Usage</h2>
        <p className="mt-3 text-sm text-bone/70">GET /api/v1/usage — credits, search count, ledger.</p>
      </section>

      <section id="errors" className="scroll-mt-8">
        <h2 className="font-display text-3xl">Errors</h2>
        <ul className="mt-3 space-y-1 text-sm text-bone/70">
          <li>401 UNAUTHORIZED — missing or revoked key</li>
          <li>402 INSUFFICIENT_CREDITS</li>
          <li>429 BUDGET_EXCEEDED — platform OpenAI cap</li>
          <li>429 RATE_LIMITED — guest /api/search model cap (10/hour unless signed in)</li>
          <li>503 PAYMENTS_UNAVAILABLE — Stripe keys not set</li>
        </ul>
        <p className="mt-6 text-xs text-muted">
          /try uses unauthenticated /api/search. New model lookups are capped per hour.
          Confirmed “yes, this is what I wanted” mappings skip the model. That is the demo, not the
          product. Engine: {BRAND.engine}.
        </p>
      </section>
    </article>
  );
}
