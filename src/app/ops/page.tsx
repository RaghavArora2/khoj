import { connectDb } from "@/server/db/connect";
import { requireAdminPage } from "@/server/auth/guards";
import { analyticsService } from "@/server/services/analytics-service";
import { trafficSnapshot } from "@/server/services/traffic-service";
import { usageTotals } from "@/server/services/usage-service";
import { User } from "@/server/models/user";

export const dynamic = "force-dynamic";

export default async function OpsPage() {
  await requireAdminPage();
  await connectDb();
  const [analytics, spend, traffic, users] = await Promise.all([
    analyticsService.overview(),
    usageTotals(),
    trafficSnapshot(),
    User.countDocuments(),
  ]);

  const cards = [
    ["Users", String(users)],
    ["Searches", String(analytics.totals.searches)],
    ["AI spend", `$${spend.spentUsd.toFixed(4)} / $${spend.capUsd}`],
    ["Live · 5 min", String(traffic.requests)],
    ["Unique actors", String(traffic.uniqueActors)],
    ["Add to cart", String(analytics.totals.addToCarts)],
  ];

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs uppercase tracking-[0.16em] text-saffron">Founder</p>
        <h1 className="font-display mt-2 text-4xl">Ops</h1>
        <p className="mt-2 text-sm text-muted">Platform view. Customer console is /dashboard.</p>
      </div>
      <section className="grid grid-cols-2 gap-3 md:grid-cols-3">
        {cards.map(([label, value]) => (
          <div key={label} className="border border-line bg-[#1a1a1a] p-5">
            <p className="text-xs uppercase tracking-[0.14em] text-muted">{label}</p>
            <p className="mt-2 font-display text-3xl">{value}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
