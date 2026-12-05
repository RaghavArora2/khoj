export function siteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/$/, "");
  const vercel = process.env.VERCEL_URL?.trim();
  if (vercel) return `https://${vercel.replace(/\/$/, "")}`;
  return "http://localhost:3000";
}

export const MARKETING_PHOTOS = {
  hero: {
    src: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1600&q=70",
    alt: "Kitchen counter with organizers and everyday utensils",
  },
  rack: {
    src: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1200&q=70",
    alt: "Cookware and kitchen tools on open shelving",
  },
  home: {
    src: "https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=1200&q=70",
    alt: "Lived-in home interior with storage and furniture",
  },
  grocery: {
    src: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=70",
    alt: "Grocery shelves and packaged goods",
  },
  bath: {
    src: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=1200&q=70",
    alt: "Bathroom shelf with everyday utilities",
  },
  desk: {
    src: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=70",
    alt: "Merchandising and product-ops workspace",
  },
  language: {
    src: "https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?auto=format&fit=crop&w=1400&q=70",
    alt: "Notebook and handwritten notes on a desk",
  },
  analytics: {
    src: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=70",
    alt: "Laptop with charts and product metrics",
  },
  search: {
    src: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1400&q=70",
    alt: "Person using a laptop to search and compare",
  },
} as const;
