const HOST_RETAILER: Record<string, string> = {
  "amazon.in": "Amazon",
  "flipkart.com": "Flipkart",
  "blinkit.com": "Blinkit",
  "zepto.com": "Zepto",
  "zeptonow.com": "Zepto",
  "swiggy.com": "Instamart",
  "bigbasket.com": "bigbasket",
};

export const LIVE_PICK_DOMAINS = Object.keys(HOST_RETAILER);

export function retailerFromUrl(url: string): string {
  try {
    const host = new URL(url).hostname.replace(/^www\./, "");
    return HOST_RETAILER[host] ?? host;
  } catch {
    return "";
  }
}

export function isLiveProductUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "https:") return false;
    const host = parsed.hostname.replace(/^www\./, "");
    if (!HOST_RETAILER[host]) return false;
    const path = `${parsed.pathname}${parsed.search}`;
    if (/\/s\/?$|\/s\?|\/search|\/ps\/|\/s\/\?/.test(path)) return false;
    if (host === "amazon.in") return /\/dp\/[A-Z0-9]{8,}|\/gp\/product\//i.test(parsed.pathname);
    if (host === "flipkart.com") return /\/p\//.test(parsed.pathname);
    if (host === "bigbasket.com") return /\/pd\/|\/pb\//.test(parsed.pathname);
    return parsed.pathname.split("/").filter(Boolean).length >= 2;
  } catch {
    return false;
  }
}
