import { NextResponse } from "next/server";
import { z } from "zod";
import { currentUser } from "@/server/auth/guards";
import { connectDb } from "@/server/db/connect";
import { RateLimitedError } from "@/server/errors";
import { errorResponse } from "@/server/http";
import { intentService } from "@/server/services/intent-service";
import { guestBucketKey, rateLimitService } from "@/server/services/rate-limit-service";
import { searchService } from "@/server/services/search-service";
import { hashIp, recordTraffic } from "@/server/services/traffic-service";

export const dynamic = "force-dynamic";

const bodySchema = z.object({
  query: z.string().min(1).max(400),
  mode: z.enum(["khoj", "traditional"]).optional(),
  sessionId: z.string().optional(),
  limit: z.number().int().min(1).max(48).optional(),
});

export async function POST(request: Request) {
  const started = Date.now();
  const ipHash = hashIp(request);
  let query = "";
  let sessionId = "";
  try {
    const json = await request.json().catch(() => null);
    const parsed = bodySchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        { error: { code: "BAD_QUERY", message: "query is required" } },
        { status: 400 },
      );
    }

    query = parsed.data.query;
    sessionId = parsed.data.sessionId ?? "";
    const mode = parsed.data.mode ?? "khoj";
    await connectDb();

    const user = await currentUser();
    const bucket = guestBucketKey(ipHash, sessionId);
    let usedModel = false;
    if (!user && mode === "khoj" && (await intentService.needsModel(query))) {
      await rateLimitService.consume(bucket);
      usedModel = true;
    }

    const result = await searchService.search(parsed.data);
    const guest = user ? undefined : { ...(await rateLimitService.peek(bucket)), usedModel };

    recordTraffic({
      surface: "ghar",
      path: "/api/search",
      method: "POST",
      status: 200,
      latencyMs: Date.now() - started,
      query,
      actorType: user ? (user.role === "admin" ? "admin" : "user") : "anonymous",
      actorLabel: user?.email ?? (sessionId ? `try:${sessionId.slice(0, 10)}` : "try-guest"),
      userId: user?.id,
      ipHash,
    });

    return NextResponse.json({
      ...result,
      meta: { ...result.meta, guest },
    });
  } catch (error) {
    recordTraffic({
      surface: "ghar",
      path: "/api/search",
      method: "POST",
      status: error instanceof RateLimitedError ? 429 : 500,
      latencyMs: Date.now() - started,
      query,
      actorType: "anonymous",
      actorLabel: sessionId ? `try:${sessionId.slice(0, 10)}` : "try-guest",
      ipHash,
    });
    return errorResponse(error);
  }
}
