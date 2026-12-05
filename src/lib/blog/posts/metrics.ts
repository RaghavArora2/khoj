import { MARKETING_PHOTOS } from "@/lib/site";
import type { BlogPost } from "../types";

export const post: BlogPost = {
  slug: "ecommerce-search-quality-metrics",
  title: "Ecommerce search metrics that actually predict revenue",
  description:
    "Click-through on easy queries will lie to you. Measure zero-results, vernacular recovery, confirmation rate, and add-to-cart by query class — the search KPIs that map to money.",
  date: "2026-08-14",
  updated: "2026-08-14",
  author: "Artha",
  keywords: [
    "ecommerce search metrics",
    "search quality KPIs",
    "search conversion rate",
    "measure ecommerce search",
  ],
  cover: MARKETING_PHOTOS.desk,
  cluster: "metrics",
  readMinutes: 8,
  lede: "If your only search KPI is “CTR on the search results page,” you are grading the queries that were already easy. Revenue hides in the ones that used to return nothing.",
  sections: [
    {
      h2: "Metrics that flatter the old stack",
      paragraphs: [
        "Overall CTR, average position, and “searches with a click” improve when you merchandize head terms. They barely move when you finally understand a Hinglish purpose query that was 0.3% of traffic and 0% of revenue.",
        "Do not drop those metrics. Demote them. They are hygiene. They are not the product.",
      ],
    },
    {
      h2: "A short list that changes decisions",
      paragraphs: [
        "Split every metric by query class: title-like, purpose, vernacular, junk. Then watch:",
      ],
      list: [
        "Zero-result rate by class.",
        "Add-to-cart rate by class (not just click).",
        "Recovery rate: purpose/vernacular queries that now return a confirmed family.",
        "Confirmation rate: “yes, this is what I wanted” after a click.",
        "Repeat-query model skip rate: mappings reused without a paid model call.",
      ],
    },
    {
      h2: "Latency and spend are product metrics too",
      paragraphs: [
        "A meaning layer that adds 800ms and $0.02 per keystroke will get ripped out. Cache interpretations. Remember confirmed mappings. Cap anonymous model calls. Credits on the API, a hard platform cap on the vendor key.",
        "If you cannot explain spend per recovered cart, you do not have a business. You have a demo.",
      ],
    },
    {
      h2: "Eval before anecdotes",
      paragraphs: [
        "Keep a labeled set of messy queries with a target family. Run traditional vs meaning layer on the same catalog. Report hit rate, not vibes. Change the eval when real confirmations arrive — never by hardcoding the hero query into retrieval.",
      ],
    },
  ],
  faq: [
    {
      q: "What about NDCG and other IR metrics?",
      a: "Use them on a labeled eval set. Do not wait for a perfect graded list of 10k queries before shipping a layer. Start with family-level hit/miss plus money metrics.",
    },
    {
      q: "Should we A/B the whole site search?",
      a: "Yes, on a category or a percentage of sessions. Hold out title-like queries so you do not “lose” an A/B because brand search was already fine.",
    },
  ],
  related: ["zero-results-rate-ecommerce", "algolia-synonyms-vs-query-understanding", "catalog-vocabulary-gap"],
};
