import { MARKETING_PHOTOS } from "@/lib/site";
import type { BlogPost } from "../types";

export const post: BlogPost = {
  slug: "semantic-search-not-enough-vernacular",
  title: "Semantic search is not enough for vernacular ecommerce",
  description:
    "Embeddings help when catalog text already contains the idea. They fail on purpose language and Hinglish against English titles. Why “just add vectors” is not a query-understanding strategy.",
  date: "2026-08-14",
  updated: "2026-08-14",
  author: "Artha",
  keywords: [
    "semantic search ecommerce",
    "vector search not enough",
    "embeddings vernacular search",
    "hybrid search ecommerce",
  ],
  cover: MARKETING_PHOTOS.grocery,
  cluster: "stack",
  readMinutes: 8,
  lede: "Every search RFP now says “semantic.” If that means cosine over title embeddings, you will still miss the shopper who never used a title word. Vectors are a tool. They are not the wedge.",
  sections: [
    {
      h2: "What embeddings actually match",
      paragraphs: [
        "A good embedding brings “dish rack” near “plate drying stand” if both ideas appear in the corpus or the model’s pretraining. It does not reliably bring “bartan rakhne wali tokri” near “Stainless Steel Kitchen Organizer” if the catalog never said bartan and the title never said tokri.",
        "You can cheat by stuffing vernacular into searchable text. Then the demo sings and the science is fake. Don’t.",
      ],
    },
    {
      h2: "Hybrid is the floor, not the story",
      paragraphs: [
        "Keyword + vector is table stakes. Artha does that on the Ghar catalog. The story is still intent: extract a canonical product and synonyms first, search the expanded query, rank with category and attributes, then learn from confirmations.",
        "Skip the embed on a confirmed mapping. You already know the product. Spending another 1536 floats to rediscover it is how $5 caps die.",
      ],
    },
    {
      h2: "Where vendors blur the pitch",
      paragraphs: [
        "Algolia, Bloomreach, Constructor, and Unbxd all sell “AI.” Some of it is synonym suggestion. Some is rerank. Some is a chatbot. Ask one question: what happens to a purpose sentence that shares no tokens with any title, on a catalog that was not pre-stuffed?",
        "If the answer is “we embed the query,” ask for the eval on vernacular logs. If they do not have one, you are buying a feature checklist.",
      ],
    },
    {
      h2: "Local vectors are enough to start",
      paragraphs: [
        "You do not need a separate vector database to prove the layer. A few thousand products with stored embeddings and in-process cosine is enough for an MVP. Add ANN when the catalog is huge or latency demands it. Architecture should follow quality, not a logo on a slide.",
      ],
    },
  ],
  faq: [
    {
      q: "Should we still embed the catalog?",
      a: "Yes, as one signal. Not as the only retrieval path, and not as a substitute for intent on vernacular queries.",
    },
    {
      q: "Will a bigger embedding model fix Hinglish?",
      a: "Sometimes it helps a little. It will not replace a confirmed map of how your shoppers name your SKUs. That map is the asset.",
    },
  ],
  related: ["algolia-synonyms-vs-query-understanding", "hinglish-ecommerce-search", "articulation-gap-ecommerce-search"],
};
