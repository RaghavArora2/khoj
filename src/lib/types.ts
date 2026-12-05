export type SearchMode = "khoj" | "traditional";

export type IntentKind = "find_product" | "find_category" | "unknown";

export type QueryLanguage = "en" | "hi" | "hinglish" | "mixed" | "unknown";

export type InterpretationSource = "model" | "fallback" | "confirmed";

export type GuestQuota = {
  remaining: number;
  limit: number;
  resetAt: string;
};

export type RetailerOfferView = {
  retailerId: string;
  retailerName: string;
  etaLabel: string;
  price: number | null;
  currency: string;
  inStock: boolean | null;
  url: string;
};

export type OfferCompare = {
  familyId: string;
  sku: string;
  searchTerm: string;
  offers: RetailerOfferView[];
  disclaimer: string;
};

export type LivePick = {
  title: string;
  url: string;
  retailer: string;
  rating?: number;
  reviewCount?: number;
  priceLabel?: string;
  why: string;
};

export type RecommendResponse = {
  term: string;
  cached: boolean;
  picks: LivePick[];
  disclaimer: string;
};

export type ProductIntent = {
  intent: IntentKind;
  canonicalProduct: string;
  category: string;
  subcategory?: string;
  useCase: string;
  synonyms: string[];
  attributes: Record<string, string>;
  language: QueryLanguage;
  confidence: number;
  explanationCues: string[];
};

export type ProductCard = {
  id: string;
  sku: string;
  name: string;
  brand: string;
  price: number;
  currency: string;
  image: string;
  category: string;
  subcategory: string;
  score: number;
};

export type ProductDetail = ProductCard & {
  description: string;
  images: string[];
  attributes: Record<string, string>;
  synonyms: string[];
  tags: string[];
  inStock: boolean;
  rating: number;
  reviewCount: number;
};

export type SearchExplanation = {
  headline: string;
  alsoKnownAs: string[];
  basedOn: string;
};

export type SearchResponse = {
  searchId: string;
  query: string;
  mode: SearchMode;
  interpretation: (ProductIntent & { source: InterpretationSource }) | null;
  explanation: SearchExplanation | null;
  products: ProductCard[];
  meta: {
    resultCount: number;
    zeroResult: boolean;
    latencyMs: number;
    guest?: GuestQuota & { usedModel: boolean };
  };
};

export type AnalyticsTotals = {
  searches: number;
  khojSearches: number;
  traditionalSearches: number;
  zeroResults: number;
  zeroResultRate: number;
  lowConfidence: number;
  clicks: number;
  addToCarts: number;
  clickThroughRate: number;
  conversionRate: number;
  aiSpendUsd: number;
  aiCapUsd: number;
  aiCalls: number;
};

export type CatalogInsightView = {
  id: string;
  query: string;
  inferredIntent: string;
  suggestedSynonyms: string[];
  catalogTerms: string[];
  frequency: number;
  opportunity: string;
  avgConfidence: number;
  zeroResultRate: number;
  clickThroughRate: number;
};

export type EventType = "impression" | "click" | "add_to_cart" | "purchase";
