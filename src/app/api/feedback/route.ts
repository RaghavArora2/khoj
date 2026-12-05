import { NextResponse } from "next/server";
import { z } from "zod";
import { connectDb } from "@/server/db/connect";
import { errorResponse } from "@/server/http";
import { confirmService } from "@/server/services/confirm-service";

export const dynamic = "force-dynamic";

const bodySchema = z.object({
  searchId: z.string().min(1),
  productId: z.string().optional(),
  wanted: z.boolean(),
});

export async function POST(request: Request) {
  try {
    const json = await request.json().catch(() => null);
    const parsed = bodySchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        { error: { code: "BAD_QUERY", message: "searchId and wanted are required" } },
        { status: 400 },
      );
    }
    await connectDb();
    const result = await confirmService.record(parsed.data);
    if (!result.recorded) {
      return NextResponse.json(
        { error: { code: "BAD_QUERY", message: "could not record feedback for this search" } },
        { status: 400 },
      );
    }
    return NextResponse.json(result);
  } catch (error) {
    return errorResponse(error);
  }
}
