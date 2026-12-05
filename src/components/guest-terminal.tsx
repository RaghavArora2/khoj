"use client";

import { useEffect, useState, type FormEvent } from "react";
import { fetchGuestQuota, searchProducts, SearchApiError } from "@/lib/api";
import { fill } from "@/lib/locale";
import { parsePincode, placeForPincode } from "@/lib/pincode";
import { readStoredPincode, replaceTrySearch, tryShareUrl, writeStoredPincode } from "@/lib/prefs";
import { isSearchSaved, listSavedSearches, removeSavedSearch, saveSearch, type SavedSearch } from "@/lib/saved-searches";
import { getSessionId } from "@/lib/session";
import type { GuestQuota, SearchResponse } from "@/lib/types";
import { useLocale } from "./locale-provider";
import { InterpretationBanner } from "./interpretation-banner";
import { PriceCompare } from "./price-compare";
import { ProductPicks } from "./product-picks";
import { WantedFunnel } from "./wanted-funnel";

function quotaLabel(
  quota: (GuestQuota & { unlimited?: boolean }) | null,
  t: ReturnType<typeof useLocale>["t"],
): string {
  if (!quota) return "";
  if (quota.unlimited) return t.quotaUnlimited;
  return fill(t.quotaGuest, { remaining: quota.remaining, limit: quota.limit });
}

export function GuestTerminal() {
  const { t } = useLocale();
  const [query, setQuery] = useState("");
  const [pincode, setPincode] = useState("");
  const [saved, setSaved] = useState<SavedSearch[]>([]);
  const [data, setData] = useState<SearchResponse | null>(null);
  const [quota, setQuota] = useState<(GuestQuota & { unlimited?: boolean }) | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [shareState, setShareState] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    void fetchGuestQuota(getSessionId())
      .then(setQuota)
      .catch(() => undefined);
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("q")?.trim() ?? "";
    const pin = params.get("pin")?.trim() || readStoredPincode();
    const stored = listSavedSearches();
    let cancelled = false;
    const id = window.setTimeout(() => {
      if (cancelled) return;
      setSaved(stored);
      if (pin) setPincode(pin);
      if (q) {
        setQuery(q);
        void runQuery(q, pin);
      }
    }, 0);
    return () => {
      cancelled = true;
      window.clearTimeout(id);
    };
    // Boot from ?q= / localStorage once. runQuery is recreated each render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function runQuery(next: string, pinValue = pincode) {
    const trimmed = next.trim();
    if (!trimmed) return;
    setLoading(true);
    setError(null);
    setShareState("idle");
    const pin = parsePincode(pinValue);
    writeStoredPincode(pin ?? "");
    replaceTrySearch(trimmed, pin ?? undefined);
    try {
      const result = await searchProducts({ query: trimmed, sessionId: getSessionId() });
      setData(result);
      if (result.meta.guest) setQuota(result.meta.guest);
    } catch (err) {
      setData(null);
      if (err instanceof SearchApiError && err.code === "RATE_LIMITED") {
        const when = err.resetAt ? ` Window resets ${new Date(err.resetAt).toLocaleTimeString()}.` : "";
        setError(`${err.message}${when}`);
        if (err.remaining != null && err.limit != null && err.resetAt) {
          setQuota({ remaining: err.remaining, limit: err.limit, resetAt: err.resetAt });
        }
      } else {
        setError(t.searchError);
      }
    } finally {
      setLoading(false);
    }
  }

  async function run(event: FormEvent) {
    event.preventDefault();
    await runQuery(query);
  }

  const term = data?.interpretation?.canonicalProduct || data?.query || "";
  const pin = parsePincode(pincode);
  const place = pin ? placeForPincode(pin) : null;
  const alreadySaved = Boolean(data && isSearchSaved(data.query));

  async function share() {
    if (!data) return;
    const url = tryShareUrl(data.query, pincode);
    try {
      if (navigator.share) {
        await navigator.share({ title: term || data.query, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setShareState("copied");
    } catch {
      try {
        await navigator.clipboard.writeText(url);
        setShareState("copied");
      } catch {
        setShareState("failed");
      }
    }
  }

  function toggleSave() {
    if (!data) return;
    if (alreadySaved) {
      setSaved(removeSavedSearch(data.query));
      return;
    }
    setSaved(
      saveSearch({
        query: data.query,
        term,
        pincode: pin ?? undefined,
        savedAt: new Date().toISOString(),
      }),
    );
  }

  return (
    <div className="space-y-8">
      <form onSubmit={(event) => void run(event)} className="space-y-3">
        <div className="flex flex-col overflow-hidden border border-line bg-[#1a1a1a] sm:h-16 sm:flex-row">
          <label className="flex items-center gap-2 border-b border-line px-4 py-3 sm:border-b-0 sm:border-r">
            <span className="text-[10px] uppercase tracking-[0.14em] text-muted">{t.pincodeLabel}</span>
            <input
              value={pincode}
              onChange={(event) => setPincode(event.target.value.replace(/\D/g, "").slice(0, 6))}
              inputMode="numeric"
              autoComplete="postal-code"
              placeholder={t.pincodePlaceholder}
              className="w-20 bg-transparent outline-none placeholder:text-muted"
              aria-label={t.pincodeLabel}
            />
          </label>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t.placeholder}
            className="h-16 min-w-0 flex-1 bg-transparent px-5 outline-none placeholder:text-muted"
            aria-label={t.searchAria}
          />
          <button type="submit" disabled={loading} className="bg-saffron px-6 py-3 text-sm text-bone disabled:opacity-50 sm:py-0">
            {loading ? t.looking : t.search}
          </button>
        </div>
        <p className="text-xs text-muted">
          {place ? fill(t.pincodePlace, { place: `${place.city}, ${place.region}` }) : t.pincodeHint}
        </p>
      </form>

      {saved.length > 0 ? (
        <section>
          <p className="text-xs uppercase tracking-[0.16em] text-muted">{t.savedHeading}</p>
          <ul className="mt-3 space-y-2">
            {saved.map((item) => (
              <li key={item.query} className="flex items-center justify-between gap-3 border border-line bg-[#1a1a1a] px-3 py-2 text-sm">
                <button
                  type="button"
                  className="min-w-0 flex-1 text-left hover:text-saffron"
                  onClick={() => {
                    setQuery(item.query);
                    if (item.pincode) setPincode(item.pincode);
                    void runQuery(item.query, item.pincode ?? pincode);
                  }}
                >
                  <span className="block truncate">{item.query}</span>
                  <span className="text-xs text-muted">{item.term}</span>
                </button>
                <button
                  type="button"
                  className="text-xs text-muted hover:text-bone"
                  onClick={() => setSaved(removeSavedSearch(item.query))}
                >
                  {t.removeSaved}
                </button>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <p className="text-xs text-muted">{quotaLabel(quota, t)}</p>
      {error ? <p className="text-sm text-terracotta">{error}</p> : null}

      {data && !loading ? (
        <div className="space-y-6">
          {data.explanation && data.interpretation ? (
            <InterpretationBanner explanation={data.explanation} interpretation={data.interpretation} />
          ) : (
            <p className="text-sm text-muted">{t.usingWords}</p>
          )}
          <p className="text-xs text-muted">
            {data.interpretation?.source === "confirmed" ? `${t.remembered} ` : ""}
            {data.meta.guest?.usedModel ? `${t.usedModel} ` : ""}
            {data.meta.latencyMs} ms
          </p>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={toggleSave} className="border border-bone/40 px-4 py-2 text-sm">
              {alreadySaved ? t.saved : t.save}
            </button>
            <button type="button" onClick={() => void share()} className="border border-bone/40 px-4 py-2 text-sm">
              {shareState === "copied" ? t.copied : t.share}
            </button>
          </div>
          {shareState === "failed" ? <p className="text-sm text-terracotta">{t.shareFailed}</p> : null}
          <WantedFunnel key={data.searchId} searchId={data.searchId} productId={data.products[0]?.id} />
          <ProductPicks term={term} pincode={pin ?? undefined} />
          <PriceCompare term={term} />
        </div>
      ) : null}
    </div>
  );
}
