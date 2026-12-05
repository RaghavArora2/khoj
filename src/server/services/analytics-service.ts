import { Types } from "mongoose";
import { uniqueStrings } from "@/lib/utils";
import type {
  AnalyticsTotals,
  CatalogInsightView,
  EventType,
  ProductIntent,
} from "@/lib/types";
import { CatalogInsight } from "../models/catalog-insight";
import { SearchEvent } from "../models/search-event";
import { SearchQuery } from "../models/search-query";
import { usageTotals } from "./usage-service";

const LOW_CONFIDENCE = 0.55;

function buildOpportunity(input: {
  query: string;
  inferredIntent: string;
  catalogTerms: string[];
  suggestedSynonyms: string[];
  zeroResult: boolean;
}): string {
  if (input.zeroResult && input.inferredIntent) {
    return `Users want "${input.inferredIntent}" but search returned nothing. Check assortment or add synonyms: ${input.suggestedSynonyms.slice(0, 4).join(", ")}.`;
  }
  const catalog = input.catalogTerms[0];
  if (input.inferredIntent && catalog && !catalog.toLowerCase().includes(input.inferredIntent.toLowerCase())) {
    return `Users searched "${input.query}". Interpretation: ${input.inferredIntent}. Catalog currently says "${catalog}". Add ${input.suggestedSynonyms.slice(0, 4).join(", ") || "vernacular synonyms"} as searchable terms.`;
  }
  if (input.inferredIntent && input.query.toLowerCase() !== input.inferredIntent.toLowerCase()) {
    return `Shopper language ("${input.query}") differs from inferred product "${input.inferredIntent}". Capture that vocabulary on the SKU.`;
  }
  return "Monitor this query. Language already aligns with the catalog.";
}

export class AnalyticsService {
  async recordImpressions(searchId: string, productIds: string[], sessionId: string): Promise<void> {
    if (productIds.length === 0) return;
    await SearchEvent.insertMany(
      productIds.map((productId, position) => ({
        searchId: new Types.ObjectId(searchId),
        productId: new Types.ObjectId(productId),
        eventType: "impression" as const,
        position,
        sessionId,
      })),
    );
  }

  async recordEvent(input: {
    searchId: string;
    productId?: string;
    eventType: EventType;
    position?: number;
    sessionId: string;
  }): Promise<void> {
    await SearchEvent.create({
      searchId: new Types.ObjectId(input.searchId),
      productId: input.productId ? new Types.ObjectId(input.productId) : undefined,
      eventType: input.eventType,
      position: input.position,
      sessionId: input.sessionId,
    });

    if (input.eventType === "click") {
      const search = await SearchQuery.findById(input.searchId).lean();
      if (search?.normalizedQuery) {
        await CatalogInsight.updateOne(
          { normalizedQuery: search.normalizedQuery },
          { $inc: { clickCount: 1 } },
        );
      }
    }
  }

  async upsertInsight(input: {
    query: string;
    normalizedQuery: string;
    intent: ProductIntent | null;
    catalogTerms: string[];
    zeroResult: boolean;
  }): Promise<void> {
    if (!input.intent || input.intent.confidence < 0.35) return;
    const suggestedSynonyms = uniqueStrings([
      input.intent.canonicalProduct,
      ...input.intent.synonyms,
    ]);
    const existing = await CatalogInsight.findOne({ normalizedQuery: input.normalizedQuery }).lean();
    const frequency = (existing?.frequency ?? 0) + 1;
    const avgConfidence =
      ((existing?.avgConfidence ?? 0) * (frequency - 1) + input.intent.confidence) / frequency;
    const catalogTerms = uniqueStrings([...(existing?.catalogTerms ?? []), ...input.catalogTerms]).slice(0, 8);
    const opportunity = buildOpportunity({
      query: input.query,
      inferredIntent: input.intent.canonicalProduct,
      catalogTerms,
      suggestedSynonyms,
      zeroResult: input.zeroResult,
    });

    await CatalogInsight.updateOne(
      { normalizedQuery: input.normalizedQuery },
      {
        $set: {
          sampleQuery: input.query,
          inferredIntent: input.intent.canonicalProduct,
          category: input.intent.category,
          suggestedSynonyms,
          catalogTerms,
          opportunity,
          avgConfidence,
        },
        $inc: {
          frequency: 1,
          zeroResultCount: input.zeroResult ? 1 : 0,
        },
      },
      { upsert: true },
    );
  }

  async overview(): Promise<{
    totals: AnalyticsTotals;
    topQueries: Array<{ query: string; count: number; canonicalProduct: string }>;
    topIntents: Array<{ canonicalProduct: string; count: number }>;
    recentSearches: Array<{
      id: string;
      query: string;
      mode: string;
      canonicalProduct: string;
      resultCount: number;
      confidence: number;
      createdAt: string;
    }>;
  }> {
    const [searches, khojSearches, traditionalSearches, zeroResults, lowConfidence, clicks, addToCarts, ai] =
      await Promise.all([
        SearchQuery.countDocuments(),
        SearchQuery.countDocuments({ mode: "khoj" }),
        SearchQuery.countDocuments({ mode: "traditional" }),
        SearchQuery.countDocuments({ zeroResult: true }),
        SearchQuery.countDocuments({ mode: "khoj", confidence: { $lt: LOW_CONFIDENCE } }),
        SearchEvent.countDocuments({ eventType: "click" }),
        SearchEvent.countDocuments({ eventType: "add_to_cart" }),
        usageTotals(),
      ]);

    const searchesWithResults = Math.max(searches - zeroResults, 0);
    const [topQueries, topIntents, recent] = await Promise.all([
      SearchQuery.aggregate<{ _id: string; count: number; canonicalProduct: string }>([
        { $group: { _id: "$normalizedQuery", count: { $sum: 1 }, canonicalProduct: { $last: "$canonicalProduct" } } },
        { $sort: { count: -1 } },
        { $limit: 12 },
      ]),
      SearchQuery.aggregate<{ _id: string; count: number }>([
        { $match: { canonicalProduct: { $nin: ["", null] } } },
        { $group: { _id: "$canonicalProduct", count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 12 },
      ]),
      SearchQuery.find({}).sort({ createdAt: -1 }).limit(20).lean(),
    ]);

    return {
      totals: {
        searches,
        khojSearches,
        traditionalSearches,
        zeroResults,
        zeroResultRate: searches === 0 ? 0 : zeroResults / searches,
        lowConfidence,
        clicks,
        addToCarts,
        clickThroughRate: searchesWithResults === 0 ? 0 : clicks / searchesWithResults,
        conversionRate: searches === 0 ? 0 : addToCarts / searches,
        aiSpendUsd: ai.spentUsd,
        aiCapUsd: ai.capUsd,
        aiCalls: ai.calls,
      },
      topQueries: topQueries.map((row) => ({
        query: row._id,
        count: row.count,
        canonicalProduct: row.canonicalProduct,
      })),
      topIntents: topIntents.map((row) => ({
        canonicalProduct: row._id,
        count: row.count,
      })),
      recentSearches: recent.map((row) => ({
        id: String(row._id),
        query: row.query,
        mode: row.mode,
        canonicalProduct: row.canonicalProduct,
        resultCount: row.resultCount,
        confidence: row.confidence,
        createdAt: row.createdAt ? new Date(row.createdAt).toISOString() : "",
      })),
    };
  }

  async insights(limit = 40): Promise<CatalogInsightView[]> {
    const rows = await CatalogInsight.find({}).sort({ frequency: -1 }).limit(limit).lean();
    return rows.map((row) => ({
      id: String(row._id),
      query: row.sampleQuery,
      inferredIntent: row.inferredIntent,
      suggestedSynonyms: row.suggestedSynonyms,
      catalogTerms: row.catalogTerms,
      frequency: row.frequency,
      opportunity: row.opportunity,
      avgConfidence: row.avgConfidence,
      zeroResultRate: row.frequency === 0 ? 0 : row.zeroResultCount / row.frequency,
      clickThroughRate: row.frequency === 0 ? 0 : row.clickCount / row.frequency,
    }));
  }
}

export const analyticsService = new AnalyticsService();
