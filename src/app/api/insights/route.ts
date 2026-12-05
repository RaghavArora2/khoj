import { NextResponse } from "next/server";
import { requireAdminApi } from "@/server/auth/guards";
import { connectDb } from "@/server/db/connect";
import { errorResponse } from "@/server/http";
import { analyticsService } from "@/server/services/analytics-service";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await connectDb();
    await requireAdminApi();
    const insights = await analyticsService.insights();
    return NextResponse.json({ insights });
  } catch (error) {
    return errorResponse(error);
  }
}
