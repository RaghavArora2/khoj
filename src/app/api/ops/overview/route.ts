import { NextResponse } from "next/server";
import { requireAdminApi } from "@/server/auth/guards";
import { connectDb } from "@/server/db/connect";
import { errorResponse } from "@/server/http";
import { User } from "@/server/models/user";
import { analyticsService } from "@/server/services/analytics-service";
import { trafficSnapshot } from "@/server/services/traffic-service";
import { usageTotals } from "@/server/services/usage-service";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await connectDb();
    await requireAdminApi();
    const [analytics, spend, traffic, users] = await Promise.all([
      analyticsService.overview(),
      usageTotals(),
      trafficSnapshot(),
      User.countDocuments(),
    ]);
    return NextResponse.json({ analytics, spend, traffic, users });
  } catch (error) {
    return errorResponse(error);
  }
}
