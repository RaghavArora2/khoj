import { NextResponse } from "next/server";
import { connectDb } from "@/server/db/connect";
import { catalogService } from "@/server/services/catalog-service";

export const dynamic = "force-dynamic";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  await connectDb();
  const product = await catalogService.getById(id);
  if (!product) {
    return NextResponse.json({ error: { code: "NOT_FOUND", message: "product not found" } }, { status: 404 });
  }
  return NextResponse.json({ product });
}
