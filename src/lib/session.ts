const KEY = "khoj_session";

export function getSessionId(): string {
  if (typeof window === "undefined") return "server";
  const existing = window.localStorage.getItem(KEY);
  if (existing) return existing;
  const id = `sess_${crypto.randomUUID()}`;
  window.localStorage.setItem(KEY, id);
  return id;
}
