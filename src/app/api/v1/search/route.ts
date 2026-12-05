import { NextResponse } from "next/server";
import { z } from "zod";
import { requireApiKey } from "@/server/auth/api-key";
import { connectDb } from "@/server/db/connect";
import { errorResponse } from "@/server/http";
import { creditService } from "@/server/services/credit-service";
import { searchService } from "@/server/services/search-service";
import { hashIp, recordTraffic } from "@/server/services/traffic-service";
import { assertUnderCap } from "@/server/services/usage-service";

export const dynamic = "force-dynamic";

const bodySchema = z.object({
  query: z.string().min(1).max(400),
  mode: z.enum(["khoj", "traditional"]).optional(),
  sessionId: z.string().optional(),
  limit: z.number().int().min(1).max(48).optional(),
});

export async function POST(request: Request) {
  const started = Date.now();
  try {
    await connectDb();
    const auth = await requireApiKey(request);
    await assertUnderCap();
    const json = await request.json().catch(() => null);
    const parsed = bodySchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        { error: { code: "BAD_QUERY", message: "query is required" } },
        { status: 400 },
      );
    }
    await creditService.debit(String(auth.user._id), 1, "v1 search");
    const result = await searchService.search({
      ...parsed.data,
      sessionId: parsed.data.sessionId ?? `key_${auth.keyId}`,
    });
    recordTraffic({
      surface: "v1",
      path: "/api/v1/search",
      method: "POST",
      status: 200,
      latencyMs: Date.now() - started,
      query: parsed.data.query,
      actorType: "key",
      actorLabel: auth.user.email,
      userId: String(auth.user._id),
      keyPrefix: auth.prefix,
      ipHash: hashIp(request),
    });
    return NextResponse.json({
      ...result,
      creditsRemaining: await creditService.balance(String(auth.user._id)),
    });
  } catch (error) {
    return errorResponse(error);
  }
}
