import { MARKETING_PHOTOS } from "@/lib/site";
import type { BlogPost } from "../types";

export const post: BlogPost = {
  slug: "zero-results-rate-ecommerce",
  title: "How to diagnose a high zero-results rate in ecommerce search",
  description:
    "A practical way to read ecommerce zero-results: separate title queries from purpose and vernacular queries, then fix the language mismatch instead of buying another search box.",
  date: "2026-08-14",
  updated: "2026-08-14",
  author: "Artha",
  keywords: [
    "zero results rate ecommerce",
    "ecommerce search no results",
    "diagnose search quality",
    "search analytics merchandising",
  ],
  cover: MARKETING_PHOTOS.search,
  cluster: "metrics",
  readMinutes: 8,
  lede: "Zero-results is not one problem. “Nike shoes” returning nothing is a catalog hole. “roti garam rakhne wala dabba” returning nothing is a language hole. Treat them the same and you will hire the wrong fix.",
  sections: [
    {
      h2: "Stop averaging the whole box",
      paragraphs: [
        "A blended zero-results rate hides the queries that matter. Title-like queries should be near zero if inventory exists. Purpose and vernacular queries will look “broken” on a keyword engine even when the SKU is in stock.",
        "Tag each query before you panic. If the vernacular bucket is 20% of searches and 70% of zeros, you do not have an indexing outage. You have an articulation gap.",
      ],
    },
    {
      h2: "A working triage",
      paragraphs: [
        "Pull 30 days of searches with result count, clicks, and add-to-cart. Sample the zeros. Put each into: missing SKU, typo/junk, purpose language, vernacular/code-mix, or true unknown.",
        "Missing SKU is merchandising. Typos are fuzzy match. Purpose and vernacular are query understanding. Unknown is where you need a human for a week, not a new vendor slide.",
      ],
      list: [
        "Missing SKU: shopper used the catalog name; you do not sell it.",
        "Typo: edit distance would have saved it.",
        "Purpose / vernacular: they described the job or used spoken language.",
        "Unknown: too short, too messy, or a category you do not carry.",
      ],
    },
    {
      h2: "What “good” looks like",
      paragraphs: [
        "There is no universal target. A grocery app with strong brand search can sit under 5% zeros and still leak revenue on purpose queries. A home/kitchen catalog with English titles and Hinglish traffic can look healthy on brand terms and fail on the queries that start a new basket.",
        "Watch zero-results and conversion by language bucket. Watch “low confidence recovers” if you add an understand layer — those are the queries that used to die.",
      ],
    },
    {
      h2: "Do not optimize the demo query",
      paragraphs: [
        "Hardcoding one famous example so the sales deck works is how search products lie. If your only win is a single Hinglish phrase, you have a script, not a system.",
        "Instrument confirmation: after a click, ask whether that was the product. When shoppers say yes, remember the mapping so you do not pay a model to re-learn the same sentence. That is how quality compounds without lighting money on fire.",
      ],
    },
    {
      h2: "A one-page report for the merchandising lead",
      paragraphs: [
        "Every week, show: top purpose queries, the catalog title they landed on (or failed to), frequency, and zero-result rate. That report is the product. Search quality without vocabulary intelligence is just another dashboard nobody acts on.",
      ],
    },
  ],
  faq: [
    {
      q: "Should I hide zero-result pages or redirect to category?",
      a: "Redirecting hides the signal. Keep a honest empty state, log the query, and recover with rewritten terms when you can. Category dumps train people that search is a lottery.",
    },
    {
      q: "Will better autocomplete fix zeros?",
      a: "Autocomplete helps shoppers who already know a catalog word. It does not help the person describing a job. Fix understanding first; then autocomplete the rewritten terms.",
    },
  ],
  related: ["articulation-gap-ecommerce-search", "ecommerce-search-quality-metrics", "catalog-vocabulary-gap"],
};
