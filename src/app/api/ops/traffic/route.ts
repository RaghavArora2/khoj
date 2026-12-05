import { NextResponse } from "next/server";
import { requireAdminApi } from "@/server/auth/guards";
import { connectDb } from "@/server/db/connect";
import { errorResponse } from "@/server/http";
import { trafficSnapshot } from "@/server/services/traffic-service";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await connectDb();
    await requireAdminApi();
    return NextResponse.json(await trafficSnapshot());
  } catch (error) {
    return errorResponse(error);
  }
}
