"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { MagicAuth } from "@/components/magic-auth";

function PasswordLogin() {
  const router = useRouter();
  const params = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  return (
    <form
      className="space-y-4"
      onSubmit={async (event) => {
        event.preventDefault();
        setLoading(true);
        setError(null);
        const response = await fetch("/api/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        });
        const data = (await response.json()) as {
          error?: { message: string };
          user?: { role?: string };
        };
        setLoading(false);
        if (!response.ok) {
          setError(data.error?.message ?? "Could not log in");
          return;
        }
        const next = params.get("next");
        if (next) {
          router.push(next);
          return;
        }
        router.push(data.user?.role === "admin" ? "/ops" : "/dashboard");
      }}
    >
      <input
        type="email"
        required
        autoComplete="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="you@store.com"
        className="h-12 w-full border border-line bg-[#1a1a1a] px-4 outline-none focus:border-saffron"
      />
      <input
        type="password"
        required
        autoComplete="current-password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        placeholder="Password"
        className="h-12 w-full border border-line bg-[#1a1a1a] px-4 outline-none focus:border-saffron"
      />
      {error ? <p className="text-sm text-saffron">{error}</p> : null}
      <button type="submit" disabled={loading} className="h-12 w-full bg-saffron text-bone disabled:opacity-60">
        {loading ? "Signing in…" : "Log in"}
      </button>
    </form>
  );
}

function LoginForm() {
  const [magic, setMagic] = useState(false);
  if (magic) {
    return (
      <div className="w-full max-w-md space-y-6">
        <MagicAuth
          kicker="Console"
          title="Log in"
          hint="We email a one-time link. No password needed."
          otherHref="/signup"
          otherLabel="New here? Create an account"
        />
        <button type="button" className="text-sm text-muted underline" onClick={() => setMagic(false)}>
          Use a password instead
        </button>
      </div>
    );
  }
  return (
    <div className="w-full max-w-md space-y-8">
      <div>
        <p className="text-xs uppercase tracking-[0.16em] text-saffron">Console</p>
        <h1 className="font-display mt-2 text-4xl">Log in</h1>
        <p className="mt-2 text-sm text-muted">Password accounts and the admin console sign in here.</p>
      </div>
      <PasswordLogin />
      <button type="button" className="text-sm text-muted underline" onClick={() => setMagic(true)}>
        Email me a link instead
      </button>
      <p className="text-sm text-muted">
        <Link href="/signup" className="text-bone underline">
          New here? Create an account
        </Link>
      </p>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}
