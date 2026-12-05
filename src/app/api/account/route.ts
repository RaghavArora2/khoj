import { NextResponse } from "next/server";
import { getSession } from "@/server/auth/session";
import { connectDb } from "@/server/db/connect";
import { creditService } from "@/server/services/credit-service";
import { accountService } from "@/server/services/account-service";
import { isStripeConfigured } from "@/server/env";
import { CREDIT_PACKS } from "@/server/services/credit-service";

export const dynamic = "force-dynamic";

export async function GET() {
  const session = await getSession();
  if (!session.userId || !session.email) {
    return NextResponse.json(
      { error: { code: "UNAUTHORIZED", message: "login required" } },
      { status: 401 },
    );
  }
  await connectDb();
  const [credits, history, keys] = await Promise.all([
    creditService.balance(session.userId),
    creditService.history(session.userId),
    accountService.listKeys(session.userId),
  ]);
  return NextResponse.json({
    user: { id: session.userId, email: session.email, credits },
    keys,
    history,
    paymentsConfigured: isStripeConfigured(),
    packs: CREDIT_PACKS,
  });
}
