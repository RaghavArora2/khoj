const CATEGORY_PHOTOS: Record<string, string[]> = {
  kitchen: [
    "photo-1556911220-e15b29be8c8f",
    "photo-1556909114-f6e7ad7d3136",
    "photo-1556910103-1c02745aae4d",
    "photo-1507048331197-7d4ac70811cf",
  ],
  home: [
    "photo-1615873968403-89e068629265",
    "photo-1618220179428-22790b461013",
    "photo-1586023492125-27b2c045efd7",
  ],
  cleaning: [
    "photo-1581578731548-c64695cc6952",
    "photo-1563453392212-326f5e854473",
    "photo-1527515637462-cff94eecc1ac",
  ],
  bathroom: [
    "photo-1552321554-5fefe8c9ef14",
    "photo-1584622650111-993a426fbf0a",
    "photo-1507652313519-d4e9174996dd",
  ],
  electronics: [
    "photo-1517336714731-489689fd1ca8",
    "photo-1510557880182-3d4d3cba35a5",
    "photo-1518770660439-4636190af475",
  ],
  "mobile accessories": [
    "photo-1511707171634-5f897ff02aa9",
    "photo-1510557880182-3d4d3cba35a5",
    "photo-1601784551446-20c9e07cdbdb",
  ],
  office: [
    "photo-1497366216548-37526070297c",
    "photo-1524758631624-e2822e304c36",
    "photo-1484480974693-6ca0a78fb36b",
  ],
  "personal care": [
    "photo-1522335789203-aabd1fc54bc9",
    "photo-1596462502278-27bfdc403348",
    "photo-1571781926291-c477ebfd024b",
  ],
  storage: [
    "photo-1595428774223-ef52624120d2",
    "photo-1595079676339-1534801ad6cf",
    "photo-1558618666-fcd25c85cd64",
  ],
  grocery: [
    "photo-1542838132-92c53300491e",
    "photo-1506617420156-8e4536971650",
    "photo-1586201375761-83865001e31c",
  ],
  utility: [
    "photo-1504148455328-c376907d081c",
    "photo-1581091226825-a6a2a5aee158",
    "photo-1530124566582-a618bc2615dc",
  ],
};

export function productImage(category: string, sku: string): string {
  const photos = CATEGORY_PHOTOS[category] ?? CATEGORY_PHOTOS.home;
  let hash = 0;
  for (let i = 0; i < sku.length; i += 1) {
    hash = (hash * 31 + sku.charCodeAt(i)) >>> 0;
  }
  const photo = photos[hash % photos.length];
  return `https://images.unsplash.com/${photo}?auto=format&fit=crop&w=800&q=70`;
}
