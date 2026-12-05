import { normalizeQuery } from "@/lib/utils";
import { parsePincode, placeForPincode, recommendCacheKey } from "@/lib/pincode";
import type { LivePick, RecommendResponse } from "@/lib/types";
import { getAiProvider } from "../ai/provider";
import { BudgetExceededError } from "../errors";
import { RecommendedSet } from "../models/recommended-set";

const CACHE_MS = 1000 * 60 * 60 * 24;

export const RECOMMEND_DISCLAIMER =
  "These are live product pages we found with public reviews — not a search box. Ratings and prices are what that site published; they change. Blinkit/Zepto often have no public product URL, so Amazon and Flipkart show up more.";

export class RecommendService {
  async forTerm(term: string, pincode?: string): Promise<RecommendResponse> {
    const clean = term.trim();
    const termKey = normalizeQuery(clean);
    const pin = pincode ? parsePincode(pincode) ?? undefined : undefined;
    const empty: RecommendResponse = { term: clean, cached: false, picks: [], disclaimer: RECOMMEND_DISCLAIMER };
    if (!termKey) return empty;

    const cacheKey = recommendCacheKey(termKey, pin);
    const cached = await RecommendedSet.findOne({ termKey: cacheKey }).lean();
    if (cached && Date.now() - new Date(cached.updatedAt).getTime() < CACHE_MS) {
      return {
        term: cached.term,
        cached: true,
        picks: (cached.picks ?? []) as LivePick[],
        disclaimer: RECOMMEND_DISCLAIMER,
      };
    }

    const provider = getAiProvider();
    if (!provider) return empty;

    try {
      const place = pin ? placeForPincode(pin) : null;
      const picks = await provider.recommendProducts({
        term: clean,
        pincode: pin,
        city: place?.city,
        region: place?.region,
      });
      await RecommendedSet.findOneAndUpdate(
        { termKey: cacheKey },
        { $set: { term: clean, picks } },
        { upsert: true },
      );
      return { term: clean, cached: false, picks, disclaimer: RECOMMEND_DISCLAIMER };
    } catch (error) {
      if (error instanceof BudgetExceededError) throw error;
      if (cached) {
        return {
          term: cached.term,
          cached: true,
          picks: (cached.picks ?? []) as LivePick[],
          disclaimer: RECOMMEND_DISCLAIMER,
        };
      }
      return empty;
    }
  }

  async isFresh(term: string, pincode?: string): Promise<boolean> {
    const termKey = normalizeQuery(term);
    if (!termKey) return true;
    const pin = pincode ? parsePincode(pincode) ?? undefined : undefined;
    const cached = await RecommendedSet.findOne({ termKey: recommendCacheKey(termKey, pin) }).lean();
    return Boolean(cached && Date.now() - new Date(cached.updatedAt).getTime() < CACHE_MS);
  }
}

export const recommendService = new RecommendService();
