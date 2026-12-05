import { MARKETING_PHOTOS } from "@/lib/site";
import type { BlogPost } from "../types";

export const post: BlogPost = {
  slug: "purpose-language-product-search",
  title: "Shoppers search by the job, not the SKU name",
  description:
    "Purpose language is how people shop when they do not know the product name: the job, the room, the failure mode. Why keyword search blanks — and how query understanding recovers the SKU.",
  date: "2026-08-14",
  updated: "2026-08-14",
  author: "Artha",
  keywords: [
    "purpose language search",
    "job to be done ecommerce search",
    "shoppers describe product use",
    "ecommerce discovery search",
  ],
  cover: MARKETING_PHOTOS.home,
  cluster: "problem",
  readMinutes: 7,
  lede: "Nobody wakes up wanting a “thermal bread casserole.” They want rotis to stay warm at the table. If your search only knows the first sentence, you lose the second customer.",
  sections: [
    {
      h2: "Jobs show up in the box",
      paragraphs: [
        "Clayton Christensen’s job-to-be-done is not a workshop sticky. It is sitting in your search logs: “something to keep my wet toothbrushes,” “stop the charger falling off the table,” “store plates next to the sink so they drain.”",
        "Those queries have almost no overlap with commercial titles. A keyword engine is working as designed when it returns zero. Designed for the wrong job.",
      ],
    },
    {
      h2: "Purpose is not a synonym",
      paragraphs: [
        "“Dish rack” is a synonym of “utensil basket” in some catalogs and a different SKU in others. “Bartan rakhne wali tokri” is a use-case. Collapsing everything into a synonym file creates false merges and angry returns.",
        "Extract use-case separately from canonical product. Rank with both. Let merchandising see the pair.",
      ],
    },
    {
      h2: "Where this shows up first",
      paragraphs: [
        "Home, kitchen, bathroom, cleaning, and cheap utilities. Grocery has more brand-led queries, then suddenly a vernacular category name. Electronics accessories are almost all purpose (“girne se rokne wala”).",
        "If those are your categories, purpose language is not a research topic. It is a conversion leak.",
      ],
    },
    {
      h2: "How to recover without a chatbot",
      paragraphs: [
        "Show an interpretation banner: we think you mean X, also known as Y. Then a grid. If they click through, ask if that was it. No thread, no agent personality, no “happy to help.” Search stays search.",
        "You can try that loop on Artha’s guest terminal and on the Ghar demo store. Same engine. No account required for a first look.",
      ],
    },
  ],
  faq: [
    {
      q: "Should the search box prompt “describe the job”?",
      a: "Yes, if your catalog is discovery-heavy. Do not force it on a replenishment grocery SKU page. Match the prompt to the surface.",
    },
    {
      q: "Is this the same as visual search?",
      a: "No. Visual search starts from a photo. Purpose language starts from a sentence. Different input, same destination: a SKU.",
    },
  ],
  related: ["articulation-gap-ecommerce-search", "hinglish-ecommerce-search", "catalog-vocabulary-gap"],
};
