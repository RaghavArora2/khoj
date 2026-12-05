import { NextResponse } from "next/server";
import { requireUserApi } from "@/server/auth/guards";
import { connectDb } from "@/server/db/connect";
import { errorResponse } from "@/server/http";
import { trafficSnapshot } from "@/server/services/traffic-service";
import { creditService } from "@/server/services/credit-service";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await connectDb();
    const user = await requireUserApi();
    const [traffic, credits, history] = await Promise.all([
      trafficSnapshot(user.id),
      creditService.balance(user.id),
      creditService.history(user.id),
    ]);
    return NextResponse.json({ traffic, credits, history });
  } catch (error) {
    return errorResponse(error);
  }
}
