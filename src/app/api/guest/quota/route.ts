import { NextResponse } from "next/server";
import { currentUser } from "@/server/auth/guards";
import { connectDb } from "@/server/db/connect";
import { errorResponse } from "@/server/http";
import { guestBucketKey, rateLimitService } from "@/server/services/rate-limit-service";
import { hashIp } from "@/server/services/traffic-service";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    await connectDb();
    const user = await currentUser();
    if (user) {
      return NextResponse.json({ unlimited: true, remaining: null, limit: null, resetAt: null });
    }
    const url = new URL(request.url);
    const quota = await rateLimitService.peek(guestBucketKey(hashIp(request), url.searchParams.get("sessionId") ?? ""));
    return NextResponse.json({ unlimited: false, ...quota });
  } catch (error) {
    return errorResponse(error);
  }
}
