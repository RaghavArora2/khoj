"use client";

import { useEffect, useState } from "react";

type Payload = {
  user: { credits: number };
  keys: Array<{ id: string; name: string; prefix: string; lastUsedAt: string | null }>;
};

export default function KeysPage() {
  const [data, setData] = useState<Payload | null>(null);
  const [secret, setSecret] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    const response = await fetch("/api/account", { cache: "no-store" });
    if (response.status === 401) {
      window.location.href = "/login?next=/dashboard/keys";
      return;
    }
    setData((await response.json()) as Payload);
  }

  useEffect(() => {
    void load();
  }, []);

  if (!data) return <p className="text-muted">Loading keys…</p>;

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-saffron">API keys</p>
          <h1 className="font-display mt-2 text-4xl">Keys</h1>
          <p className="mt-2 text-sm text-muted">Secret is shown once. {data.user.credits} credits left.</p>
        </div>
        <button
          type="button"
          className="bg-saffron px-4 py-2 text-sm text-bone"
          onClick={async () => {
            const response = await fetch("/api/account/keys", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ name: "Production" }),
            });
            const json = (await response.json()) as { key?: { secret: string }; error?: { message: string } };
            if (!response.ok) {
              setError(json.error?.message ?? "Could not create key");
              return;
            }
            setSecret(json.key?.secret ?? null);
            await load();
          }}
        >
          Create key
        </button>
      </div>
      {secret ? (
        <p className="border border-saffron bg-[#1a1a1a] px-4 py-3 text-sm">
          Copy now — shown once: <code className="break-all">{secret}</code>
        </p>
      ) : null}
      {error ? <p className="text-sm text-saffron">{error}</p> : null}
      <ul className="space-y-2 text-sm">
        {data.keys.map((key) => (
          <li key={key.id} className="flex items-center justify-between border border-line px-4 py-3">
            <span>
              {key.name} · <code>{key.prefix}…</code>
            </span>
            <button
              type="button"
              className="text-muted hover:text-bone"
              onClick={async () => {
                await fetch(`/api/account/keys/${key.id}`, { method: "DELETE" });
                await load();
              }}
            >
              Revoke
            </button>
          </li>
        ))}
        {data.keys.length === 0 ? <li className="text-muted">No keys yet.</li> : null}
      </ul>
    </div>
  );
}
