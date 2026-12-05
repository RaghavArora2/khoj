import { PINCODE_KEY } from "./locale";
import { parsePincode } from "./pincode";

export function readStoredPincode(): string {
  if (typeof window === "undefined") return "";
  return window.localStorage.getItem(PINCODE_KEY) ?? "";
}

export function writeStoredPincode(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 6);
  if (digits) window.localStorage.setItem(PINCODE_KEY, digits);
  else window.localStorage.removeItem(PINCODE_KEY);
  return digits;
}

export function replaceTrySearch(query: string, pincode?: string): void {
  const url = new URL(window.location.href);
  url.searchParams.set("q", query);
  if (pincode) url.searchParams.set("pin", pincode);
  else url.searchParams.delete("pin");
  window.history.replaceState(null, "", url);
}

export function tryShareUrl(query: string, pincode: string): string {
  const url = new URL("/try", window.location.origin);
  url.searchParams.set("q", query);
  const pin = parsePincode(pincode);
  if (pin) url.searchParams.set("pin", pin);
  return url.toString();
}
