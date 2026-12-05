import { Product } from "../models/product";
import { invalidateVectorStore } from "../search/local-cosine-store";
import type { ProductDetail } from "@/lib/types";

export type ProductInput = {
  sku: string;
  name: string;
  description: string;
  category: string;
  subcategory: string;
  brand: string;
  price: number;
  currency?: string;
  images: string[];
  attributes?: Record<string, string>;
  synonyms?: string[];
  tags?: string[];
  searchableText: string;
  embedding?: number[];
  inStock?: boolean;
  rating?: number;
  reviewCount?: number;
};

function toDetail(doc: {
  _id: unknown;
  sku: string;
  name: string;
  description: string;
  brand: string;
  price: number;
  currency?: string;
  images: string[];
  category: string;
  subcategory: string;
  attributes?: Record<string, string>;
  synonyms?: string[];
  tags?: string[];
  inStock?: boolean;
  rating?: number;
  reviewCount?: number;
}): ProductDetail {
  return {
    id: String(doc._id),
    sku: doc.sku,
    name: doc.name,
    description: doc.description,
    brand: doc.brand,
    price: doc.price,
    currency: doc.currency ?? "INR",
    image: doc.images[0] ?? "",
    images: doc.images,
    category: doc.category,
    subcategory: doc.subcategory,
    attributes: doc.attributes ?? {},
    synonyms: doc.synonyms ?? [],
    tags: doc.tags ?? [],
    inStock: doc.inStock ?? true,
    rating: doc.rating ?? 4,
    reviewCount: doc.reviewCount ?? 0,
    score: 0,
  };
}

export class CatalogService {
  async upsertMany(products: ProductInput[]): Promise<number> {
    if (products.length === 0) return 0;
    const ops = products.map((product) => ({
      updateOne: {
        filter: { sku: product.sku },
        update: { $set: product },
        upsert: true,
      },
    }));
    const result = await Product.bulkWrite(ops, { ordered: false });
    invalidateVectorStore();
    return (result.upsertedCount ?? 0) + (result.modifiedCount ?? 0);
  }

  async replaceAll(products: ProductInput[]): Promise<number> {
    await Product.deleteMany({});
    if (products.length === 0) {
      invalidateVectorStore();
      return 0;
    }
    await Product.insertMany(products, { ordered: false });
    invalidateVectorStore();
    return products.length;
  }

  async getById(id: string): Promise<ProductDetail | null> {
    const doc = await Product.findById(id).lean();
    if (!doc) return null;
    return toDetail(doc);
  }

  async listFeatured(limit = 8): Promise<ProductDetail[]> {
    const docs = await Product.find({}).sort({ rating: -1, reviewCount: -1 }).limit(limit).lean();
    return docs.map(toDetail);
  }

  async listByCategory(category: string, limit = 12): Promise<ProductDetail[]> {
    const docs = await Product.find({ category }).limit(limit).lean();
    return docs.map(toDetail);
  }

  async count(): Promise<number> {
    return Product.countDocuments();
  }
}

export const catalogService = new CatalogService();
