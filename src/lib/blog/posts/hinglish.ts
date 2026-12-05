import { MARKETING_PHOTOS } from "@/lib/site";
import type { BlogPost } from "../types";

export const post: BlogPost = {
  slug: "hinglish-ecommerce-search",
  title: "Hinglish product search: why Indian catalogs miss the query",
  description:
    "Indian shoppers mix Hindi, English, and spoken forms in one box. English PIMs and keyword search drop those queries. What actually works — and what stuffing Hinglish into titles will break.",
  date: "2026-08-14",
  updated: "2026-08-14",
  author: "Artha",
  keywords: [
    "Hinglish ecommerce search",
    "vernacular search India",
    "Hindi English product search",
    "code mixed search ecommerce",
  ],
  cover: MARKETING_PHOTOS.language,
  cluster: "india",
  readMinutes: 9,
  lede: "India does not search in the language your catalog was written in. The box gets Hinglish, spoken English, and job descriptions. If your index is commercial English only, a large share of intent never touches a SKU.",
  sections: [
    {
      h2: "Code-mix is the default, not an edge case",
      paragraphs: [
        "A shopper will write “charger ko table se girne se rokne wala” in the same week they write “Anker cable.” Both are valid. Only the second looks like your title field.",
        "This is not a translation problem you solve with a Hindi catalog copy pass. People mix scripts, spellings, and English product nouns inside Hindi syntax. A static glossary cannot keep up with how a city actually talks.",
      ],
    },
    {
      h2: "Do not stuff Hinglish into every product title",
      paragraphs: [
        "The tempting cheat is to paste vernacular into searchableText so keyword search “wins.” That makes traditional search look fine in a demo and proves nothing. It also pollutes browse, SEO titles, and marketplace feeds.",
        "Keep the catalog commercial. Put vernacular in the query path: interpret, expand, retrieve. Then show merchandisers the phrases customers used for a SKU titled “Stainless Steel Kitchen Organizer.” That is inventory you can act on — add a synonym, change a title, or leave the PIM clean and keep the layer.",
      ],
      note: "If your only proof is a catalog that already contains the shopper’s words, you do not have query understanding. You have a stuffed index.",
    },
    {
      h2: "What a meaning layer does with Hinglish",
      paragraphs: [
        "It extracts a canonical product (“cable clip”, “utensil basket”, “roti casserole”), a language tag, synonyms, and a use-case. Retrieval runs against the real catalog in English. Ranking can use the intent, not just token overlap.",
        "When a shopper later confirms “yes, that is what I wanted,” you store the mapping. The next identical sentence should not call a model. That is how you serve India without lighting an OpenAI bill on every pageview.",
      ],
    },
    {
      h2: "This is India-first, not India-only",
      paragraphs: [
        "The same gap exists anywhere shopper language and PIM language diverge: Spanish-English in the US, Singlish, Arabic-French, dialect vs formal copy. India is where the problem is acute and the catalogs are still English-heavy.",
        "If you sell home, kitchen, grocery, or general merchandise to Indian shoppers and your search is English-token, you are already paying for this in bounce rate. You just are not naming it.",
      ],
    },
    {
      h2: "Try it on a catalog that was not cheated",
      paragraphs: [
        "Artha’s demo store, Ghar, uses commercial English titles on purpose. Type the way you would speak. Compare traditional keyword search with the meaning layer on the same query. That comparison is the sales artifact — not a chatbot.",
      ],
    },
  ],
  faq: [
    {
      q: "Should we translate the whole catalog to Hindi?",
      a: "Translated titles help some queries and still miss purpose language and mixed syntax. Understanding the query is cheaper and cleaner than maintaining two PIMs.",
    },
    {
      q: "Is this the same as Google Indic search?",
      a: "Consumer web search has had years of click data. Your store has your catalog and your logs. You need a layer that maps your shoppers to your SKUs, not a general web index.",
    },
  ],
  related: ["articulation-gap-ecommerce-search", "semantic-search-not-enough-vernacular", "purpose-language-product-search"],
};
