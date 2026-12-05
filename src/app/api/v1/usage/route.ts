import { NextResponse } from "next/server";
import { requireApiKey } from "@/server/auth/api-key";
import { connectDb } from "@/server/db/connect";
import { errorResponse } from "@/server/http";
import { creditService } from "@/server/services/credit-service";
import { SearchQuery } from "@/server/models/search-query";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    await connectDb();
    const auth = await requireApiKey(request);
    const userId = String(auth.user._id);
    const [credits, history, searches] = await Promise.all([
      creditService.balance(userId),
      creditService.history(userId),
      SearchQuery.countDocuments({ sessionId: `key_${auth.keyId}` }),
    ]);
    return NextResponse.json({
      credits,
      searches,
      history,
    });
  } catch (error) {
    return errorResponse(error);
  }
}
