import { NextResponse } from "next/server";
import { z } from "zod";
import { requireApiKey } from "@/server/auth/api-key";
import { connectDb } from "@/server/db/connect";
import { errorResponse } from "@/server/http";
import { catalogService } from "@/server/services/catalog-service";

export const dynamic = "force-dynamic";

const productSchema = z.object({
  sku: z.string(),
  name: z.string(),
  description: z.string(),
  category: z.string(),
  subcategory: z.string(),
  brand: z.string(),
  price: z.number(),
  currency: z.string().optional(),
  images: z.array(z.string()),
  attributes: z.record(z.string(), z.string()).optional(),
  synonyms: z.array(z.string()).optional(),
  tags: z.array(z.string()).optional(),
  searchableText: z.string(),
  embedding: z.array(z.number()).optional(),
  inStock: z.boolean().optional(),
  rating: z.number().optional(),
  reviewCount: z.number().optional(),
});

const bodySchema = z.object({
  products: z.array(productSchema).min(1).max(500),
});

export async function POST(request: Request) {
  try {
    await connectDb();
    await requireApiKey(request);
    const json = await request.json().catch(() => null);
    const parsed = bodySchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        { error: { code: "BAD_QUERY", message: "products array is required" } },
        { status: 400 },
      );
    }
    const upserted = await catalogService.upsertMany(parsed.data.products);
    return NextResponse.json({ upserted });
  } catch (error) {
    return errorResponse(error);
  }
}
