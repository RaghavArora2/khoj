import { NextResponse } from "next/server";
import { z } from "zod";
import { requireApiKey } from "@/server/auth/api-key";
import { connectDb } from "@/server/db/connect";
import { errorResponse } from "@/server/http";
import { analyticsService } from "@/server/services/analytics-service";

export const dynamic = "force-dynamic";

const bodySchema = z.object({
  searchId: z.string().min(1),
  productId: z.string().optional(),
  eventType: z.enum(["impression", "click", "add_to_cart", "purchase"]),
  position: z.number().int().optional(),
  sessionId: z.string().optional(),
});

export async function POST(request: Request) {
  try {
    await connectDb();
    const auth = await requireApiKey(request);
    const json = await request.json().catch(() => null);
    const parsed = bodySchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        { error: { code: "BAD_QUERY", message: "invalid event" } },
        { status: 400 },
      );
    }
    await analyticsService.recordEvent({
      ...parsed.data,
      sessionId: parsed.data.sessionId ?? `key_${auth.keyId}`,
    });
    return new NextResponse(null, { status: 204 });
  } catch (error) {
    return errorResponse(error);
  }
}
