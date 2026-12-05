import type {
  CatalogInsightView,
  EventType,
  GuestQuota,
  OfferCompare,
  RecommendResponse,
  SearchMode,
  SearchResponse,
} from "./types";
import type { AnalyticsTotals } from "./types";

export class SearchApiError extends Error {
  constructor(
    message: string,
    public code: string,
    public status: number,
    public remaining?: number,
    public resetAt?: string,
    public limit?: number,
  ) {
    super(message);
    this.name = "SearchApiError";
  }
}

export async function searchProducts(input: {
  query: string;
  mode?: SearchMode;
  sessionId: string;
  limit?: number;
}): Promise<SearchResponse> {
  const response = await fetch("/api/search", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  if (!response.ok) {
    const data = (await response.json().catch(() => null)) as {
      error?: { code?: string; message?: string; remaining?: number; resetAt?: string; limit?: number };
    } | null;
    throw new SearchApiError(
      data?.error?.message ?? "Search failed",
      data?.error?.code ?? "SEARCH_FAILED",
      response.status,
      data?.error?.remaining,
      data?.error?.resetAt,
      data?.error?.limit,
    );
  }
  return response.json();
}

export async function fetchGuestQuota(sessionId: string): Promise<GuestQuota & { unlimited?: boolean }> {
  const response = await fetch(`/api/guest/quota?sessionId=${encodeURIComponent(sessionId)}`, {
    cache: "no-store",
  });
  if (!response.ok) throw new Error("quota failed");
  return response.json();
}

export async function confirmWanted(input: {
  searchId: string;
  productId?: string;
  wanted: boolean;
}): Promise<{ recorded: boolean; remembered: boolean }> {
  const response = await fetch("/api/feedback", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  if (!response.ok) throw new Error("Feedback failed");
  return response.json();
}

export async function fetchRecommendations(input: {
  q: string;
  sessionId: string;
  pincode?: string;
}): Promise<RecommendResponse> {
  const params = new URLSearchParams();
  params.set("q", input.q);
  params.set("sessionId", input.sessionId);
  if (input.pincode) params.set("pincode", input.pincode);
  const response = await fetch(`/api/recommend?${params.toString()}`, { cache: "no-store" });
  if (!response.ok) {
    const data = (await response.json().catch(() => null)) as {
      error?: { code?: string; message?: string; remaining?: number; resetAt?: string; limit?: number };
    } | null;
    throw new SearchApiError(
      data?.error?.message ?? "Recommendations failed",
      data?.error?.code ?? "SEARCH_FAILED",
      response.status,
      data?.error?.remaining,
      data?.error?.resetAt,
      data?.error?.limit,
    );
  }
  return response.json();
}

export async function fetchOffers(input: { q: string }): Promise<OfferCompare> {
  const params = new URLSearchParams();
  params.set("q", input.q);
  const response = await fetch(`/api/offers?${params.toString()}`, { cache: "no-store" });
  if (!response.ok) throw new Error("Offers unavailable");
  return response.json();
}

export async function trackEvent(input: {
  searchId: string;
  productId?: string;
  eventType: EventType;
  position?: number;
  sessionId: string;
}): Promise<void> {
  await fetch("/api/events", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
}

export async function fetchAnalytics(): Promise<{
  totals: AnalyticsTotals;
  topQueries: Array<{ query: string; count: number; canonicalProduct: string }>;
  topIntents: Array<{ canonicalProduct: string; count: number }>;
  recentSearches: Array<{
    id: string;
    query: string;
    mode: string;
    canonicalProduct: string;
    resultCount: number;
    confidence: number;
    createdAt: string;
  }>;
}> {
  const response = await fetch("/api/analytics", { cache: "no-store" });
  if (response.status === 401 || response.status === 403) {
    throw new Error("admin required");
  }
  return response.json();
}

export async function fetchInsights(): Promise<CatalogInsightView[]> {
  const response = await fetch("/api/insights", { cache: "no-store" });
  const data = (await response.json()) as { insights: CatalogInsightView[] };
  return data.insights;
}
