import Stripe from "stripe";
import { isStripeConfigured, stripeSecretKey } from "../env";
import { CREDIT_PACKS, type CreditPackId, creditService } from "./credit-service";

export function getStripe(): Stripe | null {
  const key = stripeSecretKey();
  if (!key) return null;
  return new Stripe(key);
}

export async function createCreditCheckout(input: {
  userId: string;
  email: string;
  pack: CreditPackId;
  origin: string;
}): Promise<{ url: string } | { error: string }> {
  const stripe = getStripe();
  if (!stripe || !isStripeConfigured()) {
    return { error: "payments not configured" };
  }
  const pack = CREDIT_PACKS[input.pack];
  const priceId =
    input.pack === "starter"
      ? process.env.STRIPE_PRICE_STARTER
      : process.env.STRIPE_PRICE_GROWTH;
  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    customer_email: input.email,
    success_url: `${input.origin}/dashboard/billing?status=success`,
    cancel_url: `${input.origin}/dashboard/billing?status=cancel`,
    metadata: {
      userId: input.userId,
      pack: input.pack,
      credits: String(pack.credits),
    },
    line_items: priceId
      ? [{ price: priceId, quantity: 1 }]
      : [
          {
            quantity: 1,
            price_data: {
              currency: "usd",
              unit_amount: pack.amountUsd * 100,
              product_data: { name: `Khoj ${pack.label} — ${pack.credits} credits` },
            },
          },
        ],
  });
  if (!session.url) return { error: "checkout session missing url" };
  return { url: session.url };
}

export async function fulfillCheckoutSession(session: Stripe.Checkout.Session): Promise<void> {
  const userId = session.metadata?.userId;
  const credits = Number(session.metadata?.credits ?? 0);
  if (!userId || !credits || !session.id) return;
  if (await creditService.alreadyPurchased(session.id)) return;
  await creditService.grant(userId, credits, `stripe ${session.metadata?.pack ?? "pack"}`, session.id);
}
