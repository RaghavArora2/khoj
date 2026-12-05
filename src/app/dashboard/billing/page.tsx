"use client";

import { useEffect, useState } from "react";

type Packs = {
  starter: { credits: number; amountUsd: number; label: string };
  growth: { credits: number; amountUsd: number; label: string };
};

export default function BillingPage() {
  const [packs, setPacks] = useState<Packs | null>(null);
  const [paymentsConfigured, setPaymentsConfigured] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    void fetch("/api/account", { cache: "no-store" }).then(async (response) => {
      if (response.status === 401) {
        window.location.href = "/login?next=/dashboard/billing";
        return;
      }
      const data = (await response.json()) as { packs: Packs; paymentsConfigured: boolean };
      setPacks(data.packs);
      setPaymentsConfigured(data.paymentsConfigured);
    });
  }, []);

  async function buy(pack: "starter" | "growth") {
    const response = await fetch("/api/account/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ pack }),
    });
    const data = (await response.json()) as { url?: string; error?: { message: string } };
    if (data.url) {
      window.location.href = data.url;
      return;
    }
    setMessage(data.error?.message ?? "payments not configured");
  }

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs uppercase tracking-[0.16em] text-saffron">Billing</p>
        <h1 className="font-display mt-2 text-4xl">Credits</h1>
        <p className="mt-2 text-sm text-muted">
          Stripe Checkout waits for your own keys. Wellnessz payment secrets are not used.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {packs
          ? (["starter", "growth"] as const).map((id) => (
              <article key={id} className="border border-line bg-[#1a1a1a] p-6">
                <h2 className="font-display text-2xl">{packs[id].label}</h2>
                <p className="mt-2 text-3xl">${packs[id].amountUsd}</p>
                <p className="mt-1 text-sm text-muted">{packs[id].credits} credits</p>
                <button
                  type="button"
                  onClick={() => buy(id)}
                  disabled={!paymentsConfigured}
                  className="mt-4 bg-saffron px-4 py-2 text-sm text-bone disabled:opacity-50"
                >
                  {paymentsConfigured ? "Buy" : "payments not configured"}
                </button>
              </article>
            ))
          : null}
      </div>
      {message ? <p className="text-sm text-saffron">{message}</p> : null}
    </div>
  );
}
