import { PageIntro } from "@/components/site/page-intro";
import { isAiConfigured } from "@/server/env";
import { connectDb } from "@/server/db/connect";
import { usageTotals } from "@/server/services/usage-service";

export const dynamic = "force-dynamic";

export default async function StatusPage() {
  let mongo = false;
  let remainingUsd: number | null = null;
  try {
    await connectDb();
    const spend = await usageTotals();
    mongo = true;
    remainingUsd = spend.remainingUsd;
  } catch {
    mongo = false;
  }

  const rows = [
    ["API", "Operational"],
    ["Mongo", mongo ? "Operational" : "Degraded"],
    ["Intent model", isAiConfigured() ? "Configured" : "Not configured"],
    ["Platform AI budget", remainingUsd != null ? `$${remainingUsd.toFixed(4)} remaining` : "Unknown"],
  ];

  return (
    <div>
      <PageIntro kicker="Status" title="Service health">
        <p>Same signals as /api/health. Not a third-party status page.</p>
      </PageIntro>
      <div className="mx-auto max-w-3xl border-t border-line px-5 md:px-16">
        {rows.map(([label, value]) => (
          <div key={label} className="flex justify-between border-b border-line py-4 text-sm">
            <span>{label}</span>
            <span className="text-muted">{value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
