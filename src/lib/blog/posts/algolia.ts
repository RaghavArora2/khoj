import { MARKETING_PHOTOS } from "@/lib/site";
import type { BlogPost } from "../types";

export const post: BlogPost = {
  slug: "algolia-synonyms-vs-query-understanding",
  title: "Algolia synonyms are not query understanding",
  description:
    "Keep Algolia. Synonym files and query rules are not the same as interpreting a messy shopper sentence. When to add a meaning layer instead of ripping out your search platform.",
  date: "2026-08-14",
  updated: "2026-08-14",
  author: "Artha",
  keywords: [
    "Algolia synonyms",
    "Algolia vs semantic search",
    "query understanding ecommerce",
    "search layer not replacement",
  ],
  cover: MARKETING_PHOTOS.analytics,
  cluster: "stack",
  readMinutes: 8,
  lede: "Algolia is good at what it was built for: fast lexical retrieval, facets, and merchandising. It is a weak place to hide “the shopper described a job in Hinglish.” Those are different products.",
  sections: [
    {
      h2: "What synonyms actually do",
      paragraphs: [
        "A synonym says: treat “chapati box” as “roti casserole” when both appear as tokens. That is useful after you know the pair. It does nothing for a sentence that never contains either phrase.",
        "Query rules, optional filters, and AI synonym suggestions still assume you can get the query close to catalog language. The expensive queries never start there.",
      ],
    },
    {
      h2: "Replacement sales are how search startups die",
      paragraphs: [
        "Telling a retailer to rip out Algolia, Constructor, or Shopify search means you are now on the hook for facets, merchandising, A/B, personalization, and uptime. You will lose that deal to the incumbent.",
        "The wedge that survives is thinner: understand the query, optionally retrieve, always record the vocabulary gap. Hand rewritten terms to the engine they already trust.",
      ],
    },
    {
      h2: "A clean split of responsibility",
      paragraphs: [
        "Meaning layer: language, canonical product, synonyms, use-case, confidence, explanation. Search platform: index, typo tolerance, facets, merch rules, ranking within the rewritten space.",
        "If confidence is high, expand or replace the query. If it is low, fall back to lexical and log the miss. Do not invent a chatbot in the search box. Shoppers came to find a product, not to chat.",
      ],
      list: [
        "Keep Algolia (or Elastic, Typesense, Shopify) for retrieve-and-merchandise.",
        "Put Artha in front for understand + optional hybrid retrieve.",
        "Send click and add-to-cart events so insights are honest.",
      ],
    },
    {
      h2: "When you should not add a layer",
      paragraphs: [
        "If 95% of queries are brand + product name and zeros are catalog holes, fix inventory and titles. If you are Amazon-scale with an internal query-understanding team, you already staff this. Mid-market home, grocery, and D2C in India is where the layer pays for itself.",
      ],
    },
  ],
  faq: [
    {
      q: "Does Artha replace Algolia?",
      a: "No. We say that on the homepage on purpose. Keep the storefront search you have. Send us the query.",
    },
    {
      q: "Can I only use the understand API?",
      a: "Yes. POST /api/v1/understand returns intent and rewritten terms. That is the integration if retrieval already works.",
    },
  ],
  related: ["articulation-gap-ecommerce-search", "semantic-search-not-enough-vernacular", "ecommerce-search-quality-metrics"],
};
