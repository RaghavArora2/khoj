import { config } from "dotenv";
import { resolve } from "node:path";

config({ path: resolve(process.cwd(), ".env.local") });
config({ path: resolve(process.cwd(), ".env") });

import { generateCatalog, catalogStats } from "../src/server/catalog/generate";
import { connectDb, disconnectDb } from "../src/server/db/connect";
import { Product } from "../src/server/models/product";
import { getAiProvider } from "../src/server/ai/provider";
import { catalogService } from "../src/server/services/catalog-service";

async function embedProducts(
  products: ReturnType<typeof generateCatalog>,
): Promise<ReturnType<typeof generateCatalog>> {
  const provider = getAiProvider();
  if (!provider) {
    console.log("OPENAI_API_KEY missing — seeding without embeddings. Keyword + intent still work.");
    return products;
  }

  const batchSize = 80;
  for (let i = 0; i < products.length; i += batchSize) {
    const slice = products.slice(i, i + batchSize);
    const texts = slice.map(
      (product) =>
        `${product.name}. ${product.description} Category: ${product.category}. ${product.synonyms?.join(", ")}`,
    );
    const vectors = await provider.embed(texts);
    slice.forEach((product, index) => {
      product.embedding = vectors[index];
    });
    console.log(`Embedded ${Math.min(i + batchSize, products.length)} / ${products.length}`);
  }
  return products;
}

async function main() {
  const target = Number(process.env.SEED_COUNT ?? 5000);
  console.log(`Generating ${target} products…`);
  let products = generateCatalog(target);
  console.log(catalogStats(products));

  products = await embedProducts(products);

  await connectDb();
  await catalogService.replaceAll(products);
  await Product.syncIndexes();
  const count = await catalogService.count();
  console.log(`Seeded ${count} products.`);
  await disconnectDb();
}

main().catch(async (error) => {
  console.error(error);
  await disconnectDb().catch(() => undefined);
  process.exit(1);
});
