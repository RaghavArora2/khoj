"use client";

import { useEffect, useState } from "react";
import { fetchOffers } from "@/lib/api";
import { fill } from "@/lib/locale";
import type { OfferCompare } from "@/lib/types";
import { useLocale } from "./locale-provider";

export function PriceCompare({ term }: { term: string }) {
  const { t } = useLocale();
  const [data, setData] = useState<OfferCompare | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    const q = term.trim();
    if (!q) return;
    let cancelled = false;
    fetchOffers({ q })
      .then((result) => {
        if (!cancelled) setData(result);
      })
      .catch(() => {
        if (!cancelled) setError(true);
      });
    return () => {
      cancelled = true;
    };
  }, [term]);

  if (!term.trim()) return null;
  if (error) return <p className="text-sm text-terracotta">{t.linksError}</p>;
  if (!data) return <p className="text-sm text-muted">{t.buildingLinks}</p>;

  return (
    <section className="rounded-2xl border border-line bg-paper-2 px-4 py-4">
      <p className="text-xs uppercase tracking-[0.16em] text-muted">{t.browseAll}</p>
      <h2 className="mt-1 text-lg font-medium">{t.scanTitle}</h2>
      <p className="mt-1 text-xs text-muted">{fill(t.scanHelp, { term: data.searchTerm })}</p>
      <ul className="mt-4 divide-y divide-line">
        {data.offers.map((offer) => (
          <li key={offer.retailerId}>
            <a
              href={offer.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-baseline justify-between gap-3 py-3 text-sm hover:text-saffron"
            >
              <span>
                <span className="block font-medium">{offer.retailerName}</span>
                <span className="text-xs text-muted">{offer.etaLabel}</span>
              </span>
              <span className="text-saffron">{t.openStore}</span>
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs text-muted">{t.offerDisclaimer}</p>
    </section>
  );
}
