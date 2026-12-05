import { NextResponse } from "next/server";
import { isAiConfigured } from "@/server/env";
import { connectDb } from "@/server/db/connect";
import { catalogService } from "@/server/services/catalog-service";
import { usageTotals } from "@/server/services/usage-service";

export const dynamic = "force-dynamic";

export async function GET() {
  let mongo = false;
  let products = 0;
  let spend = {
    spentUsd: 0,
    capUsd: 5,
    cutoverUsd: 4.5,
    remainingUsd: 5,
    calls: 0,
  };
  try {
    await connectDb();
    products = await catalogService.count();
    spend = await usageTotals();
    mongo = true;
  } catch {
    mongo = false;
  }

  return NextResponse.json({
    ok: mongo,
    mongo,
    products,
    ai: isAiConfigured() ? "configured" : "missing",
    aiSpendUsd: Number(spend.spentUsd.toFixed(6)),
    capUsd: spend.capUsd,
    remainingUsd: Number(spend.remainingUsd.toFixed(6)),
    aiCalls: spend.calls,
  });
}
