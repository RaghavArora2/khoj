import { NextResponse } from "next/server";
import { currentUser } from "@/server/auth/guards";
import { connectDb } from "@/server/db/connect";
import { errorResponse } from "@/server/http";
import { guestBucketKey, rateLimitService } from "@/server/services/rate-limit-service";
import { recommendService } from "@/server/services/recommend-service";
import { hashIp } from "@/server/services/traffic-service";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const q = url.searchParams.get("q")?.trim() ?? "";
    const pincode = url.searchParams.get("pincode")?.trim() || undefined;
    if (!q) {
      return NextResponse.json({ error: { code: "BAD_QUERY", message: "q is required" } }, { status: 400 });
    }
    await connectDb();
    const user = await currentUser();
    if (!user && !(await recommendService.isFresh(q, pincode))) {
      await rateLimitService.consume(guestBucketKey(hashIp(request), url.searchParams.get("sessionId") ?? ""));
    }
    return NextResponse.json(await recommendService.forTerm(q, pincode));
  } catch (error) {
    return errorResponse(error);
  }
}
