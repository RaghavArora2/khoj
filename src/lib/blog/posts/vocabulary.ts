import { MARKETING_PHOTOS } from "@/lib/site";
import type { BlogPost } from "../types";

export const post: BlogPost = {
  slug: "catalog-vocabulary-gap",
  title: "What customers call it vs what your PIM says",
  description:
    "Vocabulary intelligence is the merchandising product hiding inside search logs: customers say X, the catalog says Y. How to turn that into title changes, synonyms, and revenue — not another vanity dashboard.",
  date: "2026-08-14",
  updated: "2026-08-14",
  author: "Artha",
  keywords: [
    "catalog vocabulary gap",
    "PIM vs customer language",
    "merchandising search insights",
    "product title vs search query",
  ],
  cover: MARKETING_PHOTOS.rack,
  cluster: "merchandising",
  readMinutes: 8,
  lede: "Search is not only a box. It is the cheapest interview you will ever run with shoppers. Most teams throw the transcript away and keep the titles they wrote in a workshop.",
  sections: [
    {
      h2: "The B2B artifact is the gap, not the grid",
      paragraphs: [
        "A pretty result grid is a consumer feature. A merchandiser needs: this query, this inferred product, these catalog titles, this frequency, this zero-result rate, this click-through. That list is how you decide whether to rename a SKU or leave the PIM alone and keep a synonym in the layer.",
        "Without that loop, “AI search” is a novelty. With it, you have something a head of merchandising will sit in a meeting for.",
      ],
    },
    {
      h2: "Do not automatically rewrite every title",
      paragraphs: [
        "Customer language is messy. You do not want “bartan tokri” as the PDP H1 if you also sell on marketplaces that expect commercial English. The right action is often: keep the title, add a synonym, or add a merchandising rule — not a bulk rename.",
        "The insight product should recommend, with evidence. Humans still own the PIM.",
      ],
    },
    {
      h2: "How confirmations make the map honest",
      paragraphs: [
        "Clicks are a weak label. People click the least-wrong tile. A one-line funnel — “Is this what you wanted?” — turns a click into a training pair. When they say yes, remember the query-to-product mapping so you stop paying a model for the same sentence.",
        "When they say no, do not poison the map. Count the rejection. That is how you avoid teaching the system that the first tile is always right.",
      ],
    },
    {
      h2: "A weekly merchandising ritual",
      paragraphs: [
        "Thirty minutes. Top new vernacular phrases. Which families they mapped to. Which still zero. One title change, three synonym adds, two “leave it.” Ship. Repeat. That beats a quarterly taxonomy project that nobody finishes.",
      ],
    },
  ],
  faq: [
    {
      q: "Is this the same as searchandising rules?",
      a: "Rules pin a query to a collection you already named. Vocabulary intelligence tells you the names you never wrote down. Use both.",
    },
    {
      q: "Who owns the backlog — search or merchandising?",
      a: "Merchandising owns titles and taxonomy. Search owns the layer and the log. The report is the handshake.",
    },
  ],
  related: ["zero-results-rate-ecommerce", "articulation-gap-ecommerce-search", "ecommerce-search-quality-metrics"],
};
