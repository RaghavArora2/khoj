import Link from "next/link";
import { requireUserPage } from "@/server/auth/guards";
import { connectDb } from "@/server/db/connect";
import { creditService } from "@/server/services/credit-service";
import { accountService } from "@/server/services/account-service";
import { trafficSnapshot } from "@/server/services/traffic-service";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const user = await requireUserPage("/dashboard");
  await connectDb();
  const [credits, keys, traffic] = await Promise.all([
    creditService.balance(user.id),
    accountService.listKeys(user.id),
    trafficSnapshot(user.id),
  ]);

  return (
    <div className="space-y-10">
      <div>
        <p className="text-xs uppercase tracking-[0.16em] text-saffron">Overview</p>
        <h1 className="font-display mt-2 text-4xl">Console</h1>
      </div>
      <section className="grid gap-4 md:grid-cols-3">
        <div className="border border-line bg-[#1a1a1a] p-5">
          <p className="text-xs uppercase tracking-[0.14em] text-muted">Credits</p>
          <p className="mt-2 font-display text-4xl">{credits}</p>
        </div>
        <div className="border border-line bg-[#1a1a1a] p-5">
          <p className="text-xs uppercase tracking-[0.14em] text-muted">Active keys</p>
          <p className="mt-2 font-display text-4xl">{keys.length}</p>
        </div>
        <div className="border border-line bg-[#1a1a1a] p-5">
          <p className="text-xs uppercase tracking-[0.14em] text-muted">Requests · 5 min</p>
          <p className="mt-2 font-display text-4xl">{traffic.requests}</p>
        </div>
      </section>
      <div className="flex gap-3 text-sm">
        <Link href="/dashboard/keys" className="bg-saffron px-4 py-2 text-bone">
          Create a key
        </Link>
        <Link href="/docs" className="border border-bone/40 px-4 py-2">
          Read docs
        </Link>
      </div>
    </div>
  );
}
