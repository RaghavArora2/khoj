import type { ProductInput } from "../services/catalog-service";
import { PRODUCT_FAMILIES } from "./families";
import { productImage } from "./images";

function hashString(value: string): number {
  let hash = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function mulberry32(seed: number): () => number {
  return () => {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pick<T>(items: T[], index: number): T {
  return items[index % items.length];
}

function interpolate(min: number, max: number, rand: number): number {
  return Math.round(min + (max - min) * rand);
}

function combinations(family: typeof PRODUCT_FAMILIES[number]) {
  const rows: Array<{
    brand: string;
    color: string;
    material: string;
    size: string;
    commercialName: string;
  }> = [];
  for (const brand of family.brands) {
    for (const color of family.colors) {
      for (const material of family.materials) {
        for (const size of family.sizes) {
          for (const commercialName of family.commercialNames) {
            rows.push({ brand, color, material, size, commercialName });
          }
        }
      }
    }
  }
  return rows;
}

export function generateCatalog(target = 5000): ProductInput[] {
  const products: ProductInput[] = [];
  const familyCombos = PRODUCT_FAMILIES.map((family) => ({
    family,
    combos: combinations(family),
  }));

  let cursor = 0;
  while (products.length < target) {
    for (const { family, combos } of familyCombos) {
      if (products.length >= target) break;
      const combo = combos[cursor % combos.length];
      const sku = `GHAR-${family.id}-${products.length + 1}`.toUpperCase();
      const rand = mulberry32(hashString(sku));
      const name = `${combo.brand} ${combo.commercialName}`;
      const description = family.description
        .replaceAll("{brand}", combo.brand)
        .replaceAll("{color}", combo.color)
        .replaceAll("{material}", combo.material)
        .replaceAll("{size}", combo.size);
      const attributes = {
        color: combo.color,
        material: combo.material,
        size: combo.size,
      };
      const searchableText = [
        name,
        description,
        family.category,
        family.subcategory,
        combo.brand,
        ...family.englishSynonyms,
        ...family.tags,
        combo.color,
        combo.material,
        combo.size,
      ].join(" ");

      products.push({
        sku,
        name,
        description,
        category: family.category,
        subcategory: family.subcategory,
        brand: combo.brand,
        price: interpolate(family.price[0], family.price[1], rand()),
        currency: "INR",
        images: [productImage(family.category, sku)],
        attributes,
        synonyms: family.englishSynonyms,
        tags: family.tags,
        searchableText,
        inStock: rand() > 0.06,
        rating: Number((3.6 + rand() * 1.4).toFixed(1)),
        reviewCount: interpolate(8, 2400, rand()),
      });
    }
    cursor += 1;
  }

  return products;
}

export function catalogStats(products: ProductInput[]) {
  const categories = new Map<string, number>();
  for (const product of products) {
    categories.set(product.category, (categories.get(product.category) ?? 0) + 1);
  }
  return {
    count: products.length,
    categories: Object.fromEntries(categories),
    families: PRODUCT_FAMILIES.length,
  };
}
