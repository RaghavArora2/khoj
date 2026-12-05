import { NextResponse } from "next/server";
import { connectDb } from "@/server/db/connect";
import { catalogService } from "@/server/services/catalog-service";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const limit = Number(searchParams.get("limit") ?? 8);
  await connectDb();
  const products = category
    ? await catalogService.listByCategory(category, limit)
    : await catalogService.listFeatured(limit);
  return NextResponse.json({ products });
}
