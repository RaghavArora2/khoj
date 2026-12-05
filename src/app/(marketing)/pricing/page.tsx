import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/site/page-intro";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Find products free. Stores pay for API credits when they plug Artha into search.",
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  return (
    <div>
      <PageIntro kicker="Pricing" title="Finding products is free. The API is metered.">
        <p>
          Use Find products without an account. If you run a store, one credit is one search or
          understand call on the API.
        </p>
      </PageIntro>
      <div className="mx-auto grid max-w-[1440px] gap-px border-t border-line bg-line md:grid-cols-3">
        {[
          ["Free", "50 credits", "Signup grant. No card. Enough to curl the API and see the gap."],
          ["Starter", "$5 → 500", "For a staging integration. Stripe Checkout when your keys are set."],
          ["Growth", "$20 → 2,500", "For a live category or a pilot retailer."],
        ].map(([name, price, body]) => (
          <article key={name} className="bg-[#0a0a0a] px-5 py-12 md:px-10">
            <p className="text-xs uppercase tracking-[0.16em] text-muted">{name}</p>
            <p className="font-display mt-4 text-4xl">{price}</p>
            <p className="mt-4 text-sm text-bone/70">{body}</p>
          </article>
        ))}
      </div>
      <div className="px-5 py-16 text-center md:px-16">
        <Link href="/signup" className="bg-saffron px-6 py-3 text-sm text-bone">
          Create an account
        </Link>
      </div>
    </div>
  );
}
