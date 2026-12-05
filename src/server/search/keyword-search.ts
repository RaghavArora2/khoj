import { Product } from "../models/product";
import { tokenOverlap, tokenize } from "./normalize";

export type KeywordHit = {
  id: string;
  score: number;
};

export async function keywordSearch(query: string, limit: number): Promise<KeywordHit[]> {
  const tokens = tokenize(query);
  if (tokens.length === 0) return [];

  const textQuery = tokens.join(" ");
  let docs: Array<{
    _id: unknown;
    score?: number;
    searchableText?: string;
    name: string;
    brand: string;
  }> = [];

  try {
    docs = await Product.find(
      { $text: { $search: textQuery } },
      { score: { $meta: "textScore" }, searchableText: 1, name: 1, brand: 1 },
    )
      .sort({ score: { $meta: "textScore" } })
      .limit(Math.max(limit, 40))
      .lean();
  } catch {
    docs = [];
  }

  if (docs.length > 0) {
    const maxMeta = Math.max(...docs.map((doc) => Number(doc.score ?? 0)), 0.0001);
    return docs.map((doc) => {
      const overlap = tokenOverlap(
        tokens,
        `${doc.name} ${doc.brand} ${doc.searchableText}`,
      );
      const textScore = Number(doc.score ?? 0) / maxMeta;
      return {
        id: String(doc._id),
        score: Math.min(1, textScore * 0.65 + overlap * 0.35),
      };
    });
  }

  // Text index can miss short/non-English tokens. Fall back to regex over a capped scan.
  const escaped = tokens.map((token) => token.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const regex = new RegExp(escaped.join("|"), "i");
  const fallback = await Product.find(
    {
      $or: [
        { name: regex },
        { brand: regex },
        { category: regex },
        { subcategory: regex },
        { searchableText: regex },
      ],
    },
    { name: 1, brand: 1, searchableText: 1, category: 1, subcategory: 1 },
  )
    .limit(80)
    .lean();

  return fallback
    .map((doc) => ({
      id: String(doc._id),
      score: tokenOverlap(
        tokens,
        `${doc.name} ${doc.brand} ${doc.category} ${doc.subcategory} ${doc.searchableText}`,
      ),
    }))
    .filter((hit) => hit.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}
