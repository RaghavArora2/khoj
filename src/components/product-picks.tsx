"use client";

import { useEffect, useState } from "react";
import { fetchRecommendations, SearchApiError } from "@/lib/api";
import { fill } from "@/lib/locale";
import { getSessionId } from "@/lib/session";
import type { RecommendResponse } from "@/lib/types";
import { useLocale } from "./locale-provider";

function stars(rating?: number): string {
  if (rating == null) return "";
  return `${rating.toFixed(1)} ★`;
}

export function ProductPicks({ term, pincode }: { term: string; pincode?: string }) {
  const { t } = useLocale();
  const pin = pincode ?? "";
  const [data, setData] = useState<RecommendResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(Boolean(term.trim()));
  const [seen, setSeen] = useState({ term, pin });

  if (term !== seen.term || pin !== seen.pin) {
    setSeen({ term, pin });
    setData(null);
    setError(null);
    setLoading(Boolean(term.trim()));
  }

  useEffect(() => {
    const q = term.trim();
    if (!q) return;
    let cancelled = false;
    fetchRecommendations({ q, sessionId: getSessionId(), pincode: pin || undefined })
      .then((result) => {
        if (!cancelled) setData(result);
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        if (err instanceof SearchApiError && err.code === "RATE_LIMITED") {
          setError(err.message);
          return;
        }
        setError(t.picksError);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [term, pin, t.picksError]);

  if (!term.trim()) return null;
  if (loading) {
    return <p className="text-sm text-muted">{t.picksLoading}</p>;
  }
  if (error) return <p className="text-sm text-terracotta">{error}</p>;
  if (!data || data.picks.length === 0) {
    return <p className="text-sm text-muted">{t.picksEmpty}</p>;
  }

  return (
    <section>
      <p className="text-xs uppercase tracking-[0.16em] text-muted">{t.recommended}</p>
      <h2 className="mt-1 font-display text-2xl">{fill(t.picksTitle, { term: data.term })}</h2>
      <p className="mt-2 text-xs text-muted">
        {data.cached ? `${t.cachedLookup} ` : `${t.freshLookup} `}
        {t.recommendDisclaimer}
      </p>
      <ul className="mt-5 space-y-3">
        {data.picks.map((pick) => (
          <li key={pick.url}>
            <a
              href={pick.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block border border-line bg-[#1a1a1a] p-4 transition hover:border-saffron"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-sm font-medium leading-snug">{pick.title}</h3>
                <span className="text-xs text-saffron">{pick.retailer} →</span>
              </div>
              <p className="mt-2 text-xs text-muted">
                {[
                  stars(pick.rating),
                  pick.reviewCount != null ? `${pick.reviewCount.toLocaleString("en-IN")} ${t.reviews}` : "",
                  pick.priceLabel,
                ]
                  .filter(Boolean)
                  .join(" · ") || t.ratingFallback}
              </p>
              {pick.why ? <p className="mt-2 text-sm text-bone/70">{pick.why}</p> : null}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
