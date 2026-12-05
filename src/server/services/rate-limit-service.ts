import { RateLimitedError } from "../errors";
import { RateLimit } from "../models/rate-limit";
import type { GuestQuota } from "@/lib/types";

const WINDOW_MS = 60 * 60 * 1000;

export function guestModelLimit(): number {
  const raw = Number(process.env.GUEST_MODEL_SEARCHES_PER_HOUR);
  return Number.isFinite(raw) && raw > 0 ? Math.floor(raw) : 10;
}

export function guestBucketKey(ipHash: string, sessionId?: string): string {
  if (ipHash) return `guest:${ipHash}`;
  const session = (sessionId ?? "").trim();
  if (session) return `guest:sess:${session.slice(0, 36)}`;
  return "guest:unknown";
}

function toQuota(count: number, windowStart: Date, limit: number): GuestQuota {
  return {
    remaining: Math.max(0, limit - count),
    limit,
    resetAt: new Date(windowStart.getTime() + WINDOW_MS).toISOString(),
  };
}

export class RateLimitService {
  async peek(key: string): Promise<GuestQuota> {
    const limit = guestModelLimit();
    const doc = await RateLimit.findOne({ key }).lean();
    if (!doc) return toQuota(0, new Date(), limit);
    if (Date.now() - doc.windowStart.getTime() >= WINDOW_MS) {
      return toQuota(0, new Date(), limit);
    }
    return toQuota(doc.count, doc.windowStart, limit);
  }

  async consume(key: string): Promise<GuestQuota> {
    const limit = guestModelLimit();
    const now = Date.now();
    const existing = await RateLimit.findOne({ key });
    if (!existing || now - existing.windowStart.getTime() >= WINDOW_MS) {
      const doc = await RateLimit.findOneAndUpdate(
        { key },
        { $set: { windowStart: new Date(now), count: 1 } },
        { upsert: true, new: true },
      );
      return toQuota(doc?.count ?? 1, doc?.windowStart ?? new Date(now), limit);
    }
    if (existing.count >= limit) {
      throw new RateLimitedError(
        "Guest lookup limit reached for this hour. Sign up for an API key, or try again after the window resets.",
        toQuota(existing.count, existing.windowStart, limit),
      );
    }
    const doc = await RateLimit.findOneAndUpdate({ key }, { $inc: { count: 1 } }, { new: true });
    return toQuota(doc?.count ?? existing.count + 1, doc?.windowStart ?? existing.windowStart, limit);
  }
}

export const rateLimitService = new RateLimitService();
