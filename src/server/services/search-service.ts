import { normalizeQuery, titleCase, uniqueStrings } from "@/lib/utils";
import type {
  InterpretationSource,
  ProductCard,
  ProductIntent,
  SearchExplanation,
  SearchMode,
  SearchResponse,
} from "@/lib/types";
import { fallbackIntent } from "../ai/types";
import { BudgetExceededError } from "../errors";
import { getAiProvider } from "../ai/provider";
import { Product } from "../models/product";
import { SearchQuery } from "../models/search-query";
import { keywordSearch } from "../search/keyword-search";
import { getVectorStore } from "../search/local-cosine-store";
import { analyticsService } from "./analytics-service";
import { intentService } from "./intent-service";
import { rankProducts, type RankableProduct, type RankSignals } from "./ranking-service";

function expandedQuery(query: string, intent: ProductIntent): string {
  return uniqueStrings([intent.canonicalProduct, ...intent.synonyms, query]).join(" ");
}

function explanationOf(intent: ProductIntent): SearchExplanation {
  const alsoKnownAs = uniqueStrings(intent.synonyms)
    .filter((syn) => syn.toLowerCase() !== intent.canonicalProduct.toLowerCase())
    .slice(0, 4)
    .map(titleCase);
  return {
    headline: titleCase(intent.canonicalProduct || "something in the catalog"),
    alsoKnownAs,
    basedOn: intent.explanationCues.slice(0, 4).join(" + ") || intent.useCase || intent.language,
  };
}

type LeanProduct = RankableProduct & {
  sku: string;
  price: number;
  currency: string;
  images: string[];
};

function toCard(product: LeanProduct & { score: number }): ProductCard {
  return {
    id: product.id,
    sku: product.sku,
    name: product.name,
    brand: product.brand,
    price: product.price,
    currency: product.currency,
    image: product.images[0] ?? "",
    category: product.category,
    subcategory: product.subcategory,
    score: Number(product.score.toFixed(4)),
  };
}

export class SearchService {
  async search(input: {
    query: string;
    mode?: SearchMode;
    sessionId?: string;
    limit?: number;
  }): Promise<SearchResponse> {
    const started = Date.now();
    const query = input.query.trim();
    const mode: SearchMode = input.mode ?? "khoj";
    const limit = Math.min(input.limit ?? 24, 48);
    const sessionId = input.sessionId ?? "";

    let intent: ProductIntent | null = null;
    let source: InterpretationSource = "fallback";
    let confirmedProductId: string | undefined;

    if (mode === "khoj") {
      try {
        const interpreted = await intentService.interpret(query);
        intent = interpreted.intent;
        source = interpreted.source;
        confirmedProductId = interpreted.confirmedProductId;
      } catch (error) {
        if (!(error instanceof BudgetExceededError)) throw error;
        intent = fallbackIntent(query);
        source = "fallback";
      }
    }

    const retrievalQuery = mode === "khoj" && intent ? expandedQuery(query, intent) : query;
    const keywordHits = await keywordSearch(retrievalQuery, 60);
    const exactHits =
      mode === "khoj" && intent
        ? await keywordSearch(uniqueStrings([query, intent.canonicalProduct]).join(" "), 40)
        : [];
    const signals = new Map<string, RankSignals>();
    for (const hit of exactHits) {
      signals.set(hit.id, { keywordScore: hit.score, semanticScore: 0 });
    }
    for (const hit of keywordHits) {
      const current = signals.get(hit.id) ?? { keywordScore: 0, semanticScore: 0 };
      current.keywordScore = Math.max(current.keywordScore, hit.score * 0.72);
      signals.set(hit.id, current);
    }

    if (confirmedProductId) {
      const current = signals.get(confirmedProductId) ?? { keywordScore: 0, semanticScore: 0 };
      current.keywordScore = Math.max(current.keywordScore, 1);
      current.semanticScore = Math.max(current.semanticScore, 0.9);
      signals.set(confirmedProductId, current);
    }

    if (mode === "khoj" && source !== "confirmed") {
      const provider = getAiProvider();
      if (provider) {
        try {
          const [vector] = await provider.embed([retrievalQuery]);
          const vectorHits = await getVectorStore().query(vector, 40);
          for (const hit of vectorHits) {
            const current = signals.get(hit.id) ?? { keywordScore: 0, semanticScore: 0 };
            current.semanticScore = Math.max(current.semanticScore, (hit.score + 1) / 2);
            signals.set(hit.id, current);
          }
        } catch {
          // Vector is optional. Keyword + intent expansion still stands.
        }
      }
    }

    const ids = [...signals.keys()].slice(0, 80);
    const docs = ids.length
      ? await Product.find({ _id: { $in: ids } }).lean()
      : [];
    const byId = new Map(docs.map((doc) => [String(doc._id), doc]));
    const rankable = ids.flatMap((id): LeanProduct[] => {
      const doc = byId.get(id);
      if (!doc) return [];
      return [
        {
          id,
          sku: doc.sku,
          name: doc.name,
          brand: doc.brand,
          category: doc.category,
          subcategory: doc.subcategory,
          description: doc.description,
          synonyms: doc.synonyms ?? [],
          tags: doc.tags ?? [],
          attributes: (doc.attributes ?? {}) as Record<string, string>,
          searchableText: doc.searchableText,
          price: doc.price,
          currency: doc.currency ?? "INR",
          images: doc.images ?? [],
        },
      ];
    });

    const ranked = rankProducts(rankable, mode === "khoj" ? intent : null, signals).slice(0, limit);
    const extras = new Map(rankable.map((row) => [row.id, row]));
    const products = ranked.flatMap((product) => {
      const extra = extras.get(product.id);
      if (!extra) return [];
      return [toCard({ ...extra, score: product.score })];
    });

    const latencyMs = Date.now() - started;
    const record = await SearchQuery.create({
      query,
      normalizedQuery: normalizeQuery(query),
      mode,
      interpretedIntent: intent,
      canonicalProduct: intent?.canonicalProduct ?? "",
      confidence: intent?.confidence ?? 0,
      interpretationSource: source,
      resultIds: products.map((product) => product.id),
      resultCount: products.length,
      zeroResult: products.length === 0,
      latencyMs,
      sessionId,
    });

    const searchId = String(record._id);
    await analyticsService.recordImpressions(
      searchId,
      products.map((product) => product.id),
      sessionId,
    );

    if (mode === "khoj" && intent) {
      await analyticsService.upsertInsight({
        query,
        normalizedQuery: normalizeQuery(query),
        intent,
        catalogTerms: products.slice(0, 3).map((product) => product.name),
        zeroResult: products.length === 0,
      });
    }

    return {
      searchId,
      query,
      mode,
      interpretation: intent ? { ...intent, source } : null,
      explanation: mode === "khoj" && intent && intent.confidence >= 0.4 ? explanationOf(intent) : null,
      products,
      meta: {
        resultCount: products.length,
        zeroResult: products.length === 0,
        latencyMs,
      },
    };
  }
}

export const searchService = new SearchService();
