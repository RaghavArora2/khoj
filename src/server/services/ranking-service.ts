import { clamp } from "@/lib/utils";
import type { ProductIntent } from "@/lib/types";
import { tokenOverlap, tokenize } from "../search/normalize";

export type RankableProduct = {
  id: string;
  name: string;
  brand: string;
  category: string;
  subcategory: string;
  description: string;
  synonyms: string[];
  tags: string[];
  attributes: Record<string, string>;
  searchableText: string;
};

export type RankSignals = {
  keywordScore: number;
  semanticScore: number;
};

export type RankWeights = {
  semantic: number;
  keyword: number;
  category: number;
  titleExact: number;
  attribute: number;
  intentConfidence: number;
};

export const DEFAULT_WEIGHTS: RankWeights = {
  semantic: 0.36,
  keyword: 0.28,
  category: 0.14,
  titleExact: 0.12,
  attribute: 0.06,
  intentConfidence: 0.04,
};

function categoryMatch(intent: ProductIntent | null, product: RankableProduct): number {
  if (!intent) return 0;
  let score = 0;
  if (intent.category) {
    const want = intent.category.toLowerCase();
    if (product.category.toLowerCase() === want) score = 1;
    else if (product.subcategory.toLowerCase().includes(want)) score = 0.45;
  }
  if (intent.subcategory && product.subcategory.toLowerCase() === intent.subcategory.toLowerCase()) {
    score = Math.max(score, 1);
  }
  return score;
}

function fold(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function titleExact(intent: ProductIntent | null, product: RankableProduct): number {
  if (!intent) return 0;
  const hay = fold(`${product.name} ${product.synonyms.join(" ")}`);
  const terms = [intent.canonicalProduct, ...intent.synonyms]
    .map((term) => fold(term))
    .filter((term) => term.length > 2);
  if (terms.some((term) => hay.includes(term))) return 1;
  return Math.max(
    tokenOverlap(tokenize(intent.canonicalProduct), hay),
    ...intent.synonyms.map((syn) => tokenOverlap(tokenize(syn), hay)),
    0,
  );
}

function attributeMatch(intent: ProductIntent | null, product: RankableProduct): number {
  if (!intent) return 0;
  const entries = Object.entries(intent.attributes);
  if (entries.length === 0) return 0;
  let hits = 0;
  const hay = `${JSON.stringify(product.attributes)} ${product.searchableText}`.toLowerCase();
  for (const [, value] of entries) {
    if (value && hay.includes(value.toLowerCase())) hits += 1;
  }
  return hits / entries.length;
}

export function rankProducts(
  products: RankableProduct[],
  intent: ProductIntent | null,
  signals: Map<string, RankSignals>,
  weights: RankWeights = DEFAULT_WEIGHTS,
): Array<RankableProduct & { score: number }> {
  const confidence = intent?.confidence ?? 0.3;
  return products
    .map((product) => {
      const signal = signals.get(product.id) ?? { keywordScore: 0, semanticScore: 0 };
      const score =
        weights.semantic * signal.semanticScore +
        weights.keyword * signal.keywordScore +
        weights.category * categoryMatch(intent, product) +
        weights.titleExact * titleExact(intent, product) +
        weights.attribute * attributeMatch(intent, product) +
        weights.intentConfidence * confidence;
      return { ...product, score: clamp(score, 0, 1.5) };
    })
    .sort((a, b) => b.score - a.score);
}
