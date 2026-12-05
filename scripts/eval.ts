import { config } from "dotenv";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

config({ path: resolve(process.cwd(), ".env.local") });
config({ path: resolve(process.cwd(), ".env") });

import { connectDb, disconnectDb } from "../src/server/db/connect";
import { searchService } from "../src/server/services/search-service";

type BenchRow = {
  id: string;
  query: string;
  expectedCanonical: string;
  expectedCategory: string;
  acceptableCanonicals?: string[];
  mustIncludeAny?: string[];
};

function includesAny(hay: string, needles: string[]): boolean {
  const lower = hay.toLowerCase();
  return needles.some((needle) => lower.includes(needle.toLowerCase()));
}

function intentHit(row: BenchRow, canonical: string): boolean {
  const options = [row.expectedCanonical, ...(row.acceptableCanonicals ?? [])];
  return includesAny(canonical, options);
}

async function main() {
  const file = resolve(process.cwd(), "data/benchmark-queries.json");
  const rows = JSON.parse(readFileSync(file, "utf8")) as BenchRow[];
  await connectDb();

  let intentCorrect = 0;
  let top1 = 0;
  let top5 = 0;
  let zero = 0;
  let latency = 0;
  const failures: string[] = [];

  for (const row of rows) {
    const khoj = await searchService.search({
      query: row.query,
      mode: "khoj",
      sessionId: "eval",
      limit: 8,
    });
    latency += khoj.meta.latencyMs;
    const canonical = khoj.interpretation?.canonicalProduct ?? "";
    if (intentHit(row, canonical)) intentCorrect += 1;
    else failures.push(`${row.id} intent: "${canonical}" != ${row.expectedCanonical}`);

    if (khoj.meta.zeroResult) zero += 1;
    const names = khoj.products.map((product) => `${product.name} ${product.category} ${product.subcategory}`);
    const relevant = (name: string) =>
      includesAny(name, [
        row.expectedCanonical,
        row.expectedCategory,
        ...(row.acceptableCanonicals ?? []),
        ...(row.mustIncludeAny ?? []),
      ]);
    if (names[0] && relevant(names[0])) top1 += 1;
    if (names.some(relevant)) top5 += 1;
    else failures.push(`${row.id} retrieval miss`);
  }

  const n = rows.length;
  const report = {
    queries: n,
    intentAccuracy: Number((intentCorrect / n).toFixed(3)),
    top1: Number((top1 / n).toFixed(3)),
    top5: Number((top5 / n).toFixed(3)),
    zeroResultRate: Number((zero / n).toFixed(3)),
    avgLatencyMs: Math.round(latency / n),
    failures: failures.slice(0, 25),
  };
  console.log(JSON.stringify(report, null, 2));
  await disconnectDb();
}

main().catch(async (error) => {
  console.error(error);
  await disconnectDb().catch(() => undefined);
  process.exit(1);
});
