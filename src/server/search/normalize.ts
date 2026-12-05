const STOP = new Set([
  "a",
  "an",
  "the",
  "and",
  "or",
  "of",
  "for",
  "to",
  "in",
  "on",
  "my",
  "ke",
  "ki",
  "ka",
  "ko",
  "se",
  "mein",
  "me",
  "wali",
  "wala",
  "wale",
  "woh",
  "wo",
  "jo",
  "jisme",
  "jisse",
  "hai",
  "hain",
  "hum",
  "mujhe",
  "chahiye",
  "something",
  "thing",
  "with",
  "from",
  "that",
  "this",
]);

export function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\u0900-\u097f]+/g, " ")
    .split(/\s+/)
    .filter((token) => token.length > 1 && !STOP.has(token));
}

export function tokenOverlap(queryTokens: string[], document: string): number {
  if (queryTokens.length === 0) return 0;
  const hay = new Set(tokenize(document));
  let hits = 0;
  for (const token of queryTokens) {
    if (hay.has(token)) hits += 1;
  }
  return hits / queryTokens.length;
}

export function cosineSimilarity(a: number[], b: number[]): number {
  if (a.length === 0 || b.length === 0 || a.length !== b.length) return 0;
  let dot = 0;
  let na = 0;
  let nb = 0;
  for (let i = 0; i < a.length; i += 1) {
    dot += a[i] * b[i];
    na += a[i] * a[i];
    nb += b[i] * b[i];
  }
  if (na === 0 || nb === 0) return 0;
  return dot / (Math.sqrt(na) * Math.sqrt(nb));
}
