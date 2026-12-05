"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";

export function MagicAuth({
  title,
  kicker,
  hint,
  otherHref,
  otherLabel,
}: {
  title: string;
  kicker: string;
  hint?: string;
  otherHref: string;
  otherLabel: string;
}) {
  const params = useSearchParams();
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(
    params.get("error") === "expired"
      ? "That link expired. Ask for a new one."
      : params.get("error") === "missing"
        ? "That link was incomplete. Ask for a new one."
        : null,
  );
  const [loading, setLoading] = useState(false);
  const [devLink, setDevLink] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  async function requestLink(event: FormEvent) {
    event.preventDefault();
    setLoading(true);
    setError(null);
    setDevLink(null);
    const response = await fetch("/api/auth/magic", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, next: params.get("next") ?? undefined }),
    });
    const data = (await response.json()) as {
      error?: { message: string };
      emailed?: boolean;
      devLink?: string;
    };
    setLoading(false);
    if (!response.ok) {
      setError(data.error?.message ?? "Could not send the link");
      return;
    }
    setSent(true);
    if (data.devLink) setDevLink(data.devLink);
  }

  return (
    <div className="w-full max-w-md space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.16em] text-saffron">{kicker}</p>
        <h1 className="font-display mt-2 text-4xl">{title}</h1>
        {hint ? <p className="mt-2 text-sm text-muted">{hint}</p> : null}
      </div>
      {sent ? (
        <div className="space-y-4">
          <p className="text-sm text-bone/80">
            {devLink
              ? "No email provider is configured on this machine. Use the local link:"
              : "Check your inbox for a sign-in link. It expires in 20 minutes."}
          </p>
          {devLink ? (
            <a href={devLink} className="inline-block bg-saffron px-4 py-3 text-sm text-bone">
              Open sign-in link
            </a>
          ) : null}
          <button type="button" className="block text-sm text-muted underline" onClick={() => setSent(false)}>
            Use a different email
          </button>
        </div>
      ) : (
        <form className="space-y-4" onSubmit={(event) => void requestLink(event)}>
          <input
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@store.com"
            className="h-12 w-full border border-line bg-[#1a1a1a] px-4 outline-none focus:border-saffron"
          />
          {error ? <p className="text-sm text-saffron">{error}</p> : null}
          <button type="submit" disabled={loading} className="h-12 w-full bg-saffron text-bone disabled:opacity-60">
            {loading ? "Sending…" : "Email me a link"}
          </button>
        </form>
      )}
      <p className="text-sm text-muted">
        <Link href={otherHref} className="text-bone underline">
          {otherLabel}
        </Link>
      </p>
    </div>
  );
}
