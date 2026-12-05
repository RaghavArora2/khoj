"use client";

import { useEffect, useState } from "react";

type Snapshot = {
  traffic: {
    requests: number;
    uniqueActors: number;
    recent: Array<{
      id: string;
      path: string;
      query: string;
      status: number;
      latencyMs: number;
      at: string;
    }>;
  };
  credits: number;
};

export default function UsagePage() {
  const [data, setData] = useState<Snapshot | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function tick() {
      const response = await fetch("/api/dashboard/usage", { cache: "no-store" });
      if (response.status === 401) {
        window.location.href = "/login?next=/dashboard/usage";
        return;
      }
      const json = (await response.json()) as Snapshot;
      if (!cancelled) setData(json);
    }
    void tick();
    const id = window.setInterval(() => void tick(), 4000);
    return () => {
      cancelled = true;
      window.clearInterval(id);
    };
  }, []);

  if (!data) return <p className="text-muted">Loading usage…</p>;

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs uppercase tracking-[0.16em] text-saffron">Usage</p>
        <h1 className="font-display mt-2 text-4xl">Your traffic</h1>
        <p className="mt-2 text-sm text-muted">
          Live for your keys. {data.credits} credits remaining. Refreshes every 4s.
        </p>
      </div>
      <p className="text-sm text-muted">{data.traffic.requests} requests in the last 5 minutes</p>
      <table className="w-full text-left text-sm">
        <thead className="text-xs uppercase tracking-[0.12em] text-muted">
          <tr>
            <th className="py-2">When</th>
            <th>Path</th>
            <th>Query</th>
            <th>Status</th>
            <th>ms</th>
          </tr>
        </thead>
        <tbody>
          {data.traffic.recent.map((row) => (
            <tr key={row.id} className="border-t border-line">
              <td className="py-2 text-muted">{row.at.slice(11, 19)}</td>
              <td>{row.path}</td>
              <td className="max-w-xs truncate">{row.query}</td>
              <td>{row.status}</td>
              <td>{row.latencyMs}</td>
            </tr>
          ))}
          {data.traffic.recent.length === 0 ? (
            <tr>
              <td colSpan={5} className="py-6 text-muted">
                No authenticated API calls yet. Curl /api/v1/search with a key.
              </td>
            </tr>
          ) : null}
        </tbody>
      </table>
    </div>
  );
}
