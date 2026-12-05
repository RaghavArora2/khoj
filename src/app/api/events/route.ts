import { NextResponse } from "next/server";
import { z } from "zod";
import { connectDb } from "@/server/db/connect";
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
  const json = await request.json().catch(() => null);
  const parsed = bodySchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { error: { code: "BAD_QUERY", message: "invalid event" } },
      { status: 400 },
    );
  }

  await connectDb();
  await analyticsService.recordEvent({
    ...parsed.data,
    sessionId: parsed.data.sessionId ?? "",
  });
  return new NextResponse(null, { status: 204 });
}
