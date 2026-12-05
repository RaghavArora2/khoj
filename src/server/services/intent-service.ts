import { normalizeQuery } from "@/lib/utils";
import type { InterpretationSource, ProductIntent } from "@/lib/types";
import { getAiProvider } from "../ai/provider";
import { fallbackIntent } from "../ai/types";
import { BudgetExceededError } from "../errors";
import { confirmService } from "./confirm-service";

type CacheEntry = {
  intent: ProductIntent;
  source: InterpretationSource;
  confirmedProductId?: string;
  at: number;
};

const CACHE_TTL_MS = 1000 * 60 * 30;
const cache = new Map<string, CacheEntry>();

export type InterpretedQuery = {
  intent: ProductIntent;
  source: InterpretationSource;
  confirmedProductId?: string;
};

export class IntentService {
  async needsModel(query: string): Promise<boolean> {
    const key = normalizeQuery(query);
    if (await confirmService.lookup(key)) return false;
    const cached = cache.get(key);
    if (cached && Date.now() - cached.at < CACHE_TTL_MS) return false;
    return Boolean(getAiProvider());
  }

  async interpret(query: string): Promise<InterpretedQuery> {
    const key = normalizeQuery(query);
    const confirmed = await confirmService.lookup(key);
    if (confirmed) {
      cache.set(key, {
        intent: confirmed.intent,
        source: "confirmed",
        confirmedProductId: confirmed.productId,
        at: Date.now(),
      });
      return {
        intent: confirmed.intent,
        source: "confirmed",
        confirmedProductId: confirmed.productId,
      };
    }

    const cached = cache.get(key);
    if (cached && Date.now() - cached.at < CACHE_TTL_MS) {
      return {
        intent: cached.intent,
        source: cached.source,
        confirmedProductId: cached.confirmedProductId,
      };
    }

    const provider = getAiProvider();
    if (!provider) {
      const intent = fallbackIntent(query);
      return { intent, source: "fallback" };
    }

    try {
      const intent = await Promise.race([
        provider.interpretQuery({ query }),
        new Promise<never>((_, reject) => {
          setTimeout(() => reject(new Error("intent timeout")), 8000);
        }),
      ]);
      cache.set(key, { intent, source: "model", at: Date.now() });
      return { intent, source: "model" };
    } catch (error) {
      if (error instanceof BudgetExceededError) throw error;
      const intent = fallbackIntent(query);
      return { intent, source: "fallback" };
    }
  }
}

export const intentService = new IntentService();
