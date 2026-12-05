export type SavedSearch = {
  query: string;
  term: string;
  pincode?: string;
  savedAt: string;
};

const KEY = "artha_saved_searches";
const MAX = 20;
export const EMPTY_SAVED_SEARCHES: SavedSearch[] = [];

let cachedRaw: string | null | undefined;
let cachedList: SavedSearch[] = EMPTY_SAVED_SEARCHES;

export function listSavedSearches(): SavedSearch[] {
  if (typeof window === "undefined") return EMPTY_SAVED_SEARCHES;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw === cachedRaw) return cachedList;
    cachedRaw = raw;
    if (!raw) {
      cachedList = EMPTY_SAVED_SEARCHES;
      return cachedList;
    }
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) {
      cachedList = EMPTY_SAVED_SEARCHES;
      return cachedList;
    }
    const next = parsed.filter(isSavedSearch).slice(0, MAX);
    cachedList = next.length === 0 ? EMPTY_SAVED_SEARCHES : next;
    return cachedList;
  } catch {
    cachedList = EMPTY_SAVED_SEARCHES;
    return cachedList;
  }
}

export function saveSearch(item: SavedSearch): SavedSearch[] {
  const next = [
    item,
    ...listSavedSearches().filter((row) => normalize(row.query) !== normalize(item.query)),
  ].slice(0, MAX);
  persist(next);
  return next;
}

export function removeSavedSearch(query: string): SavedSearch[] {
  const next = listSavedSearches().filter((row) => normalize(row.query) !== normalize(query));
  persist(next);
  return next;
}

export function isSearchSaved(query: string): boolean {
  const key = normalize(query);
  return listSavedSearches().some((row) => normalize(row.query) === key);
}

function persist(items: SavedSearch[]): void {
  const raw = JSON.stringify(items);
  window.localStorage.setItem(KEY, raw);
  cachedRaw = raw;
  cachedList = items.length === 0 ? EMPTY_SAVED_SEARCHES : items;
}

function normalize(query: string): string {
  return query.trim().toLowerCase();
}

function isSavedSearch(value: unknown): value is SavedSearch {
  if (!value || typeof value !== "object") return false;
  const row = value as SavedSearch;
  return typeof row.query === "string" && typeof row.term === "string" && typeof row.savedAt === "string";
}
