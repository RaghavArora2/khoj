"use client";

import type { SearchExplanation, SearchResponse } from "@/lib/types";
import { useLocale } from "./locale-provider";

export function InterpretationBanner({
  explanation,
  interpretation,
}: {
  explanation: SearchExplanation;
  interpretation: NonNullable<SearchResponse["interpretation"]>;
}) {
  const { t } = useLocale();
  return (
    <section className="rounded-2xl border border-line bg-paper-2 px-5 py-4">
      <p className="text-xs uppercase tracking-[0.16em] text-muted">{t.weThink}</p>
      <h2 className="mt-1 text-2xl font-semibold tracking-tight">{explanation.headline}</h2>
      {explanation.alsoKnownAs.length > 0 ? (
        <p className="mt-2 text-sm text-muted">
          {t.alsoKnownAs} {explanation.alsoKnownAs.join(" · ")}
        </p>
      ) : null}
      {explanation.basedOn ? (
        <p className="mt-3 text-sm">
          {t.basedOn} <span className="text-muted">{explanation.basedOn}</span>
        </p>
      ) : null}
      <p className="mt-2 text-xs text-muted">
        {interpretation.language} · {t.confidence} {Math.round(interpretation.confidence * 100)}%
        {interpretation.source === "fallback" ? ` · ${t.fallback}` : ""}
        {interpretation.source === "confirmed" ? ` · ${t.rememberedSource}` : ""}
      </p>
    </section>
  );
}
