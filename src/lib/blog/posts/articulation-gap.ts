import { MARKETING_PHOTOS } from "@/lib/site";
import type { BlogPost } from "../types";

export const post: BlogPost = {
  slug: "articulation-gap-ecommerce-search",
  title: "Why shoppers can describe a product and still get zero results",
  description:
    "The articulation gap is why ecommerce search fails when customers know the job and catalogs know the SKU. How to see it, measure it, and close it without ripping out Algolia.",
  date: "2026-08-14",
  updated: "2026-08-14",
  author: "Artha",
  keywords: [
    "articulation gap ecommerce",
    "shoppers don't know product name",
    "ecommerce search zero results",
    "purpose language product search",
  ],
  cover: MARKETING_PHOTOS.hero,
  cluster: "problem",
  readMinutes: 9,
  lede: "A shopper can hold the product in their head and still lose to your search box. That is not a ranking bug. It is a language mismatch between how people ask and how catalogs are written.",
  sections: [
    {
      h2: "The query is fluent. The catalog is not.",
      paragraphs: [
        "Most search stacks assume the shopper will type a fragment of the title, brand, or category you already stored. That is true for replenishment (“Prestige 3L cooker”) and false for discovery (“bartan rakhne wali tokri”, “the thing that keeps rotis warm”, “charger ko table se girne se rokne wala”).",
        "Those second queries are not typos. They are how a person describes a job, a room, or a vernacular name. Keyword engines look for those tokens in commercial English titles and return nothing — or worse, a plausible wrong aisle.",
      ],
    },
    {
      h2: "Call it the articulation gap",
      paragraphs: [
        "The articulation gap is the distance between the words a shopper has and the words your PIM uses. Synonym lists try to paper over it. They fail when the shopper never said the synonym you wrote down.",
        "This is why “add more synonyms in Algolia” is a treadmill. You are guessing tomorrow’s vernacular from yesterday’s tickets. The durable asset is a map of how real people named real SKUs — confirmed, counted, and shown to merchandisers.",
      ],
      list: [
        "Purpose language: the job, not the object (“keep wet toothbrushes upright”).",
        "Physical description: shape, material, where it lives in the house.",
        "Code-mixed vernacular: Hinglish and spoken Indian English against English titles.",
      ],
    },
    {
      h2: "Zero results is the loudest symptom, not the only one",
      paragraphs: [
        "A high zero-results rate is how the gap shows up in dashboards. The quieter failure is “something came back, and it was the wrong family.” That still converts poorly and trains shoppers to leave.",
        "If you only watch click-through on the queries that already match titles, you will congratulate a search that is blind to the hardest 15–30% of traffic — often first-time and vernacular shoppers, who are expensive to acquire.",
      ],
    },
    {
      h2: "Do not start by replacing your search platform",
      paragraphs: [
        "Algolia, Elastic, Typesense, and Shopify search are good at lexical retrieval once the query is in catalog language. The missing piece is understanding: extract a canonical product, synonyms, and use-case, then search — or hand rewritten terms back to the engine you already pay for.",
        "That is a layer, not a rip-and-replace. Storefront stays yours. Checkout stays yours. You keep filters, merchandising rules, and personalization.",
      ],
    },
    {
      h2: "What to do this week",
      paragraphs: [
        "Export a week of search logs. Split queries into three buckets: title-like, purpose/vernacular, and garbage. Measure zero-results and add-to-cart by bucket, not as one blended rate.",
        "Pick ten purpose queries from the middle bucket. Run them on your live search and on a meaning layer (you can try Artha on the Ghar catalog without an account). If the gap is real, you will see it in one afternoon — not after a six-month platform migration.",
      ],
    },
  ],
  faq: [
    {
      q: "Is this just semantic search or embeddings?",
      a: "No. Vectors help when the catalog text already contains the idea. Vernacular and purpose queries often share no tokens and little embedding overlap with a commercial title. You need intent extraction plus retrieval, then a record of the vocabulary gap.",
    },
    {
      q: "Can I fix this with a bigger synonym file?",
      a: "Synonyms help exact aliases you already know. They do not help the next unscripted sentence. Treat synonyms as an output of learning, not the strategy.",
    },
  ],
  related: ["zero-results-rate-ecommerce", "purpose-language-product-search", "algolia-synonyms-vs-query-understanding"],
};
