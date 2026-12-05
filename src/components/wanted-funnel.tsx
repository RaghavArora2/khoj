"use client";

import { useState } from "react";
import { confirmWanted } from "@/lib/api";
import { useLocale } from "./locale-provider";

export function WantedFunnel({
  searchId,
  productId,
}: {
  searchId: string;
  productId?: string;
}) {
  const { t } = useLocale();
  const [state, setState] = useState<"ask" | "yes" | "no" | "error">("ask");
  const [busy, setBusy] = useState(false);

  async function answer(wanted: boolean) {
    setBusy(true);
    try {
      await confirmWanted({ searchId, productId, wanted });
      setState(wanted ? "yes" : "no");
    } catch {
      setState("error");
    } finally {
      setBusy(false);
    }
  }

  if (state === "yes") {
    return <p className="rounded-2xl border border-line bg-paper-2 px-4 py-3 text-sm">{t.funnelYes}</p>;
  }
  if (state === "no") {
    return <p className="rounded-2xl border border-line bg-paper-2 px-4 py-3 text-sm text-muted">{t.funnelNo}</p>;
  }
  if (state === "error") {
    return <p className="text-sm text-terracotta">{t.funnelError}</p>;
  }

  return (
    <div className="rounded-2xl border border-line bg-paper-2 px-4 py-4">
      <p className="text-sm font-medium">{t.meantTitle}</p>
      <p className="mt-1 text-xs text-muted">{t.meantHelp}</p>
      <div className="mt-3 flex gap-2">
        <button
          type="button"
          disabled={busy}
          onClick={() => void answer(true)}
          className="bg-ink px-4 py-2 text-sm text-paper-2 disabled:opacity-50"
        >
          {t.yes}
        </button>
        <button
          type="button"
          disabled={busy}
          onClick={() => void answer(false)}
          className="border border-line px-4 py-2 text-sm disabled:opacity-50"
        >
          {t.notThis}
        </button>
      </div>
    </div>
  );
}
