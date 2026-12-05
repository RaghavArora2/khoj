export const OFFER_DISCLAIMER =
  "Each row opens that store’s live search. The price you see there is theirs, for your pincode. We do not have their cart APIs, so we do not invent rupee amounts here.";

export const LIVE_STORES = [
  { id: "blinkit", name: "Blinkit", etaLabel: "Usually 8–15 min", href: (q: string) => `https://blinkit.com/s/?q=${q}` },
  { id: "zepto", name: "Zepto", etaLabel: "Usually 8–15 min", href: (q: string) => `https://www.zepto.com/search?query=${q}` },
  { id: "instamart", name: "Instamart", etaLabel: "Usually 10–20 min", href: (q: string) => `https://www.swiggy.com/instamart/search?query=${q}` },
  { id: "bigbasket", name: "bigbasket", etaLabel: "Same day / scheduled", href: (q: string) => `https://www.bigbasket.com/ps/?q=${q}` },
  { id: "amazon", name: "Amazon", etaLabel: "1–2 days typical", href: (q: string) => `https://www.amazon.in/s?k=${q}` },
  { id: "flipkart", name: "Flipkart", etaLabel: "1–3 days typical", href: (q: string) => `https://www.flipkart.com/search?q=${q}` },
] as const;
