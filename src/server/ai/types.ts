import { z } from "zod";
import type { LivePick, ProductIntent } from "@/lib/types";

export const productIntentSchema = z.object({
  intent: z.enum(["find_product", "find_category", "unknown"]),
  canonicalProduct: z.string(),
  category: z.string(),
  subcategory: z.string().optional().default(""),
  useCase: z.string(),
  synonyms: z.array(z.string()).default([]),
  attributes: z.record(z.string(), z.string()).default({}),
  language: z.enum(["en", "hi", "hinglish", "mixed", "unknown"]),
  confidence: z.number().min(0).max(1),
  explanationCues: z.array(z.string()).default([]),
});

export type InterpretInput = {
  query: string;
};

export type RecommendInput = {
  term: string;
  pincode?: string;
  city?: string;
  region?: string;
};

export interface AiProvider {
  interpretQuery(input: InterpretInput): Promise<ProductIntent>;
  embed(texts: string[]): Promise<number[][]>;
  recommendProducts(input: RecommendInput): Promise<LivePick[]>;
}

export function fallbackIntent(query: string): ProductIntent {
  return {
    intent: "unknown",
    canonicalProduct: query.trim(),
    category: "",
    subcategory: "",
    useCase: "",
    synonyms: [],
    attributes: {},
    language: "unknown",
    confidence: 0.2,
    explanationCues: [],
  };
}
