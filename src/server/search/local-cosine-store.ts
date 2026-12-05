import { Product } from "../models/product";
import { cosineSimilarity } from "./normalize";
import type { VectorHit, VectorStore } from "./vector-store";

type CachedVector = {
  id: string;
  embedding: number[];
};

let cache: CachedVector[] | null = null;
let loading: Promise<CachedVector[]> | null = null;

async function load(): Promise<CachedVector[]> {
  if (cache) return cache;
  if (!loading) {
    loading = Product.find({ embedding: { $exists: true, $ne: [] } }, { embedding: 1 })
      .lean()
      .then((docs) => {
        cache = docs
          .filter((doc) => Array.isArray(doc.embedding) && doc.embedding.length > 0)
          .map((doc) => ({
            id: String(doc._id),
            embedding: doc.embedding as number[],
          }));
        return cache;
      })
      .finally(() => {
        loading = null;
      });
  }
  return loading;
}

export class LocalCosineStore implements VectorStore {
  async query(vector: number[], k: number): Promise<VectorHit[]> {
    const items = await load();
    if (items.length === 0) return [];
    const scored = items.map((item) => ({
      id: item.id,
      score: cosineSimilarity(vector, item.embedding),
    }));
    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, k);
  }

  invalidate(): void {
    cache = null;
  }
}

const singleton = new LocalCosineStore();

export function getVectorStore(): VectorStore {
  return singleton;
}

export function invalidateVectorStore(): void {
  singleton.invalidate();
}
