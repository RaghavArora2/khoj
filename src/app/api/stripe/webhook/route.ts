import { NextResponse } from "next/server";
import { connectDb } from "@/server/db/connect";
import { getStripe } from "@/server/services/stripe-service";
import { fulfillCheckoutSession } from "@/server/services/stripe-service";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const stripe = getStripe();
  const secret = process.env.STRIPE_WEBHOOK_SECRET?.trim();
  if (!stripe || !secret) {
    return NextResponse.json(
      { error: { code: "PAYMENTS_UNAVAILABLE", message: "payments not configured" } },
      { status: 503 },
    );
  }
  const signature = request.headers.get("stripe-signature");
  if (!signature) {
    return NextResponse.json({ error: { code: "BAD_QUERY", message: "missing signature" } }, { status: 400 });
  }
  const raw = await request.text();
  try {
    const event = stripe.webhooks.constructEvent(raw, signature, secret);
    if (event.type === "checkout.session.completed") {
      await connectDb();
      await fulfillCheckoutSession(event.data.object);
    }
    return NextResponse.json({ received: true });
  } catch {
    return NextResponse.json({ error: { code: "BAD_QUERY", message: "invalid webhook" } }, { status: 400 });
  }
}
