"use client";

import { useEffect, useState } from "react";

type Row = {
  id: string;
  at: string;
  surface: string;
  actorLabel: string;
  path: string;
  query: string;
  status: number;
  latencyMs: number;
};

type Snapshot = {
  requests: number;
  uniqueActors: number;
  ghar: number;
  v1: number;
  recent: Row[];
};

export function LiveTraffic() {
  const [data, setData] = useState<Snapshot | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function tick() {
      const response = await fetch("/api/ops/traffic", { cache: "no-store" });
      if (response.status === 401 || response.status === 403) {
        window.location.href = "/login?next=/ops/traffic";
        return;
      }
      if (!response.ok) {
        if (!cancelled) setError("Could not load traffic");
        return;
      }
      const json = (await response.json()) as Snapshot;
      if (!cancelled) {
        setData(json);
        setError(null);
      }
    }
    void tick();
    const id = window.setInterval(() => void tick(), 2500);
    return () => {
      cancelled = true;
      window.clearInterval(id);
    };
  }, []);

  if (error) return <p className="text-saffron">{error}</p>;
  if (!data) return <p className="text-muted">Listening…</p>;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-saffron">
        <span className="inline-block h-2 w-2 animate-pulse bg-saffron" />
        Live · last 5 minutes
      </div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {[
          ["Requests", data.requests],
          ["Actors", data.uniqueActors],
          ["Find products", data.ghar],
          ["v1", data.v1],
        ].map(([label, value]) => (
          <div key={String(label)} className="border border-line bg-[#1a1a1a] p-4">
            <p className="text-xs text-muted">{label}</p>
            <p className="font-display text-3xl">{value}</p>
          </div>
        ))}
      </div>
      <table className="w-full text-left text-sm">
        <thead className="text-xs uppercase tracking-[0.12em] text-muted">
          <tr>
            <th className="py-2">Time</th>
            <th>Who</th>
            <th>Surface</th>
            <th>Path</th>
            <th>Query</th>
            <th>ms</th>
          </tr>
        </thead>
        <tbody>
          {data.recent.map((row) => (
            <tr key={row.id} className="border-t border-line">
              <td className="py-2 text-muted">{row.at.slice(11, 19)}</td>
              <td>{row.actorLabel}</td>
              <td>{row.surface}</td>
              <td>{row.path}</td>
              <td className="max-w-xs truncate">{row.query}</td>
              <td>{row.latencyMs}</td>
            </tr>
          ))}
          {data.recent.length === 0 ? (
            <tr>
              <td colSpan={6} className="py-6 text-muted">
                Quiet. Search on Find products or curl v1 to see rows land.
              </td>
            </tr>
          ) : null}
        </tbody>
      </table>
    </div>
  );
}
