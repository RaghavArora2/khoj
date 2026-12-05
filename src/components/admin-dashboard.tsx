"use client";

import { useEffect, useState } from "react";
import { fetchAnalytics, fetchInsights } from "@/lib/api";
import type { AnalyticsTotals, CatalogInsightView } from "@/lib/types";

function pct(value: number): string {
  return `${Math.round(value * 100)}%`;
}

function Card({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-2xl border border-line bg-paper-2 p-4">
      <p className="text-xs uppercase tracking-[0.14em] text-muted">{label}</p>
      <p className="mt-2 text-2xl font-semibold">{value}</p>
    </div>
  );
}

export function AdminDashboard() {
  const [totals, setTotals] = useState<AnalyticsTotals | null>(null);
  const [topQueries, setTopQueries] = useState<Array<{ query: string; count: number; canonicalProduct: string }>>([]);
  const [topIntents, setTopIntents] = useState<Array<{ canonicalProduct: string; count: number }>>([]);
  const [recent, setRecent] = useState<
    Array<{
      id: string;
      query: string;
      mode: string;
      canonicalProduct: string;
      resultCount: number;
      confidence: number;
      createdAt: string;
    }>
  >([]);
  const [insights, setInsights] = useState<CatalogInsightView[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([fetchAnalytics(), fetchInsights()])
      .then(([analytics, nextInsights]) => {
        setTotals(analytics.totals);
        setTopQueries(analytics.topQueries);
        setTopIntents(analytics.topIntents);
        setRecent(analytics.recentSearches);
        setInsights(nextInsights);
      })
      .catch(() => setError("Could not load analytics. Admin session required."));
  }, []);

  if (error) return <p className="text-terracotta">{error}</p>;
  if (!totals) return <p className="text-muted">Loading dashboard…</p>;

  return (
    <div className="space-y-10">
      <section className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <Card label="Searches" value={totals.searches} />
        <Card label="Zero-result rate" value={pct(totals.zeroResultRate)} />
        <Card label="Click-through" value={pct(totals.clickThroughRate)} />
        <Card label="Search to cart" value={pct(totals.conversionRate)} />
        <Card label="Khoj searches" value={totals.khojSearches} />
        <Card label="Traditional" value={totals.traditionalSearches} />
        <Card label="Low confidence" value={totals.lowConfidence} />
        <Card label="Add to cart" value={totals.addToCarts} />
        <Card
          label="AI spend"
          value={`$${(totals.aiSpendUsd ?? 0).toFixed(4)} / $${totals.aiCapUsd ?? 5}`}
        />
        <Card label="AI calls" value={totals.aiCalls ?? 0} />
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Vocabulary opportunities</h2>
        <p className="text-sm text-muted">
          Queries where shopper language differs from catalog titles. This is the B2B artifact.
        </p>
        {insights.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-line p-6 text-sm text-muted">
            No insights yet. Run a few messy searches on the storefront, then refresh.
          </p>
        ) : (
          <div className="overflow-x-auto rounded-2xl border border-line bg-paper-2">
            <table className="min-w-full text-left text-sm">
              <thead className="border-b border-line text-xs uppercase tracking-[0.12em] text-muted">
                <tr>
                  <th className="px-4 py-3">Shopper query</th>
                  <th className="px-4 py-3">Khoj heard</th>
                  <th className="px-4 py-3">Catalog says</th>
                  <th className="px-4 py-3">n</th>
                  <th className="px-4 py-3">Opportunity</th>
                </tr>
              </thead>
              <tbody>
                {insights.map((insight) => (
                  <tr key={insight.id} className="border-b border-line/70 align-top">
                    <td className="px-4 py-3 font-medium">{insight.query}</td>
                    <td className="px-4 py-3">{insight.inferredIntent}</td>
                    <td className="px-4 py-3 text-muted">{insight.catalogTerms[0] ?? "—"}</td>
                    <td className="px-4 py-3">{insight.frequency}</td>
                    <td className="px-4 py-3 text-muted">{insight.opportunity}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <div className="grid gap-6 md:grid-cols-2">
        <section>
          <h2 className="mb-3 text-lg font-semibold">Top queries</h2>
          <ul className="space-y-2 text-sm">
            {topQueries.map((row) => (
              <li key={row.query} className="flex justify-between gap-4 border-b border-line py-2">
                <span>
                  {row.query}
                  {row.canonicalProduct ? (
                    <span className="block text-xs text-muted">{row.canonicalProduct}</span>
                  ) : null}
                </span>
                <span>{row.count}</span>
              </li>
            ))}
            {topQueries.length === 0 ? <li className="text-muted">None yet.</li> : null}
          </ul>
        </section>
        <section>
          <h2 className="mb-3 text-lg font-semibold">Inferred intents</h2>
          <ul className="space-y-2 text-sm">
            {topIntents.map((row) => (
              <li key={row.canonicalProduct} className="flex justify-between border-b border-line py-2">
                <span>{row.canonicalProduct}</span>
                <span>{row.count}</span>
              </li>
            ))}
            {topIntents.length === 0 ? <li className="text-muted">None yet.</li> : null}
          </ul>
        </section>
      </div>

      <section>
        <h2 className="mb-3 text-lg font-semibold">Recent searches</h2>
        <div className="overflow-x-auto rounded-2xl border border-line bg-paper-2">
          <table className="min-w-full text-left text-sm">
            <thead className="border-b border-line text-xs uppercase tracking-[0.12em] text-muted">
              <tr>
                <th className="px-4 py-3">Query</th>
                <th className="px-4 py-3">Mode</th>
                <th className="px-4 py-3">Intent</th>
                <th className="px-4 py-3">Results</th>
                <th className="px-4 py-3">Conf.</th>
              </tr>
            </thead>
            <tbody>
              {recent.map((row) => (
                <tr key={row.id} className="border-b border-line/70">
                  <td className="px-4 py-3">{row.query}</td>
                  <td className="px-4 py-3">{row.mode}</td>
                  <td className="px-4 py-3">{row.canonicalProduct || "—"}</td>
                  <td className="px-4 py-3">{row.resultCount}</td>
                  <td className="px-4 py-3">{Math.round(row.confidence * 100)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
