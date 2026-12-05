import { NextResponse } from "next/server";
import { z } from "zod";
import { getSession } from "@/server/auth/session";
import { connectDb } from "@/server/db/connect";
import { createCreditCheckout } from "@/server/services/stripe-service";
import { CREDIT_PACKS } from "@/server/services/credit-service";

export const dynamic = "force-dynamic";

const bodySchema = z.object({
  pack: z.enum(["starter", "growth"]),
});

export async function POST(request: Request) {
  const session = await getSession();
  if (!session.userId || !session.email) {
    return NextResponse.json(
      { error: { code: "UNAUTHORIZED", message: "login required" } },
      { status: 401 },
    );
  }
  const parsed = bodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json(
      { error: { code: "BAD_QUERY", message: "pack must be starter or growth" } },
      { status: 400 },
    );
  }
  await connectDb();
  const origin = new URL(request.url).origin;
  const result = await createCreditCheckout({
    userId: session.userId,
    email: session.email,
    pack: parsed.data.pack,
    origin,
  });
  if ("error" in result) {
    return NextResponse.json(
      {
        error: { code: "PAYMENTS_UNAVAILABLE", message: result.error },
        packs: CREDIT_PACKS,
      },
      { status: 503 },
    );
  }
  return NextResponse.json({ url: result.url });
}
