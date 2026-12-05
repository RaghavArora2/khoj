import { PageIntro } from "@/components/site/page-intro";

export default function ChangelogPage() {
  return (
    <PageIntro kicker="Changelog" title="What shipped">
      <p>2026-08-14 — Email magic link for console sign-in. Password still works as a fallback.</p>
      <p>2026-08-14 — Removed the public demo shop. Find products has favicon, pincode, save/share, Hindi labels.</p>
      <p>2026-08-14 — One Artha brand; Find products + roadmap.</p>
      <p>2026-08-14 — /try is live store links; Ghar catalog stays the retailer demo.</p>
      <p>2026-08-14 — Journal, sitemap/schema, richer marketing pages.</p>
      <p>2026-08-14 — Guest terminal, confirm-to-remember, live Blinkit/Zepto/Instamart search links (Ghar price only).</p>
      <p>2026-08-14 — Public marketing site, docs, signed-in console, founder ops, live traffic.</p>
      <p>2026-08-14 — v1 API, credits, $5 OpenAI cap, Ghar demo catalog.</p>
    </PageIntro>
  );
}
