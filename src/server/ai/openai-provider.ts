import OpenAI from "openai";
import { embeddingModel, intentModel, openaiApiKey } from "../env";
import { assertUnderCap, recordUsage } from "../services/usage-service";
import { isLiveProductUrl, retailerFromUrl } from "../catalog/live-picks";
import {
  fallbackIntent,
  productIntentSchema,
  type AiProvider,
  type InterpretInput,
  type RecommendInput,
} from "./types";
import type { LivePick, ProductIntent } from "@/lib/types";
import { z } from "zod";

const pickSchema = z.object({
  title: z.string().min(3),
  url: z.string().url(),
  retailer: z.string().optional(),
  rating: z.number().min(0).max(5).optional(),
  reviewCount: z.number().min(0).optional(),
  priceLabel: z.string().optional(),
  why: z.string().optional(),
});

const SYSTEM_PROMPT = `You interpret ecommerce search queries for retailers whose catalogs use English commercial product names.

Shoppers often describe a product by purpose, appearance, room, or vernacular language (especially Hinglish) instead of the catalog title.

Return strict JSON with:
- intent: find_product | find_category | unknown
- canonicalProduct: short English product type a catalog would use (not a sentence)
- category: one of kitchen, home, cleaning, bathroom, electronics, mobile accessories, office, personal care, storage, grocery, utility, or ""
- subcategory: short English subcategory or ""
- useCase: one short phrase
- synonyms: 4-8 search terms a catalog or shopper might use, mixing English commercial names and common vernacular when relevant
- attributes: object of useful constraints (color, material, room, brand) — empty if none
- language: en | hi | hinglish | mixed | unknown
- confidence: 0-1
- explanationCues: 2-5 short tokens/phrases from the query that drove the interpretation

Rules:
- Do not invent a specific brand unless the query names one.
- Do not return product IDs or prices.
- Prefer a concrete product type over a vague category when possible.
- If the query is already a brand + product, keep it; set high confidence.
- If ambiguous, lower confidence and still give the best product type.
- Always include catalog-facing English synonyms, not only a translation.`;

const FEW_SHOTS = `Examples of the *kind* of mapping (do not treat these as the only products):
- "something to keep my wet toothbrushes" → toothbrush holder
- "baal sukhane wali machine" → hair dryer
- "wire ko table ke edge pe rokne wala" → cable clip
- "kapde sukhane ka stand" → clothes drying stand
- "fridge ki shelf pe bichane wali sheet" → refrigerator shelf liner
- "milton bottle 1 litre" → water bottle
- "usb c fast charging cable" → USB-C cable`;

export class OpenAiProvider implements AiProvider {
  private client: OpenAI;

  constructor(apiKey = openaiApiKey()) {
    if (!apiKey) {
      throw new Error("OPENAI_API_KEY is not configured");
    }
    this.client = new OpenAI({ apiKey });
  }

  async interpretQuery(input: InterpretInput): Promise<ProductIntent> {
    await assertUnderCap();
    const model = intentModel();
    const completion = await this.client.chat.completions.create({
      model,
      temperature: 0.2,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: `${SYSTEM_PROMPT}\n\n${FEW_SHOTS}` },
        { role: "user", content: input.query },
      ],
    });

    const usage = completion.usage;
    await recordUsage({
      model,
      purpose: "intent",
      promptTokens: usage?.prompt_tokens ?? 0,
      completionTokens: usage?.completion_tokens ?? 0,
    });

    const raw = completion.choices[0]?.message?.content;
    if (!raw) return fallbackIntent(input.query);

    try {
      const parsed = productIntentSchema.parse(JSON.parse(raw));
      return {
        ...parsed,
        synonyms: parsed.synonyms.map((s) => s.trim()).filter(Boolean).slice(0, 10),
        explanationCues: parsed.explanationCues.map((s) => s.trim()).filter(Boolean).slice(0, 6),
        confidence: Math.min(1, Math.max(0, parsed.confidence)),
      };
    } catch {
      return fallbackIntent(input.query);
    }
  }

  async embed(texts: string[]): Promise<number[][]> {
    if (texts.length === 0) return [];
    await assertUnderCap();
    const model = embeddingModel();
    const response = await this.client.embeddings.create({
      model,
      input: texts,
    });
    await recordUsage({
      model,
      purpose: "embed",
      promptTokens: response.usage?.prompt_tokens ?? 0,
      completionTokens: 0,
    });
    return response.data
      .slice()
      .sort((a, b) => a.index - b.index)
      .map((row) => row.embedding);
  }

  async recommendProducts(input: RecommendInput): Promise<LivePick[]> {
    const product = input.term.trim();
    if (!product) return [];
    await assertUnderCap();
    const model = intentModel();
    const place = [input.city, input.region].filter(Boolean).join(", ");
    const locationLine = input.pincode
      ? `\nShopper pincode: ${input.pincode}${place ? ` (${place})` : ""}. Prefer listings that ship there. Do not invent local cart prices.`
      : "";
    const response = await this.client.responses.create({
      model,
      tools: [
        {
          type: "web_search",
          search_context_size: "medium",
          user_location: {
            type: "approximate",
            country: "IN",
            timezone: "Asia/Kolkata",
            ...(input.city ? { city: input.city } : {}),
            ...(input.region ? { region: input.region } : {}),
          },
          filters: {
            allowed_domains: [
              "amazon.in",
              "flipkart.com",
              "blinkit.com",
              "zepto.com",
              "zeptonow.com",
              "swiggy.com",
              "bigbasket.com",
            ],
          },
        },
      ],
      input: `Find currently listed, well-reviewed products in India for: "${product}"${locationLine}

Return JSON only, no markdown:
{"picks":[{"title":"","url":"","rating":4.4,"reviewCount":1200,"priceLabel":"₹499","why":"why this one"}]}

Rules:
- 5 to 8 picks, best-reviewed first
- Prefer 4.0+ stars and higher review counts
- url MUST be a real product page from your search (Amazon /dp/, Flipkart /p/, or a real Blinkit/Zepto/Instamart/bigbasket product URL)
- Do not use search-results URLs
- Do not invent a URL, rating, review count, or price. Omit a field if you did not see it
- Prefer Amazon.in and Flipkart when those have clear review data`,
    });

    const usage = response.usage;
    await recordUsage({
      model,
      purpose: "recommend",
      promptTokens: usage?.input_tokens ?? 0,
      completionTokens: usage?.output_tokens ?? 0,
    });

    const raw = extractJson(response.output_text ?? "");
    if (!raw) return [];
    const parsed = z.object({ picks: z.array(z.unknown()) }).safeParse(raw);
    if (!parsed.success) return [];

    const picks: LivePick[] = [];
    for (const row of parsed.data.picks) {
      const item = pickSchema.safeParse(row);
      if (!item.success || !isLiveProductUrl(item.data.url)) continue;
      picks.push({
        title: item.data.title.trim(),
        url: item.data.url,
        retailer: retailerFromUrl(item.data.url) || item.data.retailer || "",
        rating: item.data.rating,
        reviewCount: item.data.reviewCount,
        priceLabel: item.data.priceLabel,
        why: (item.data.why ?? "").trim(),
      });
    }

    return picks
      .sort((a, b) => (b.reviewCount ?? 0) * (b.rating ?? 0) - (a.reviewCount ?? 0) * (a.rating ?? 0))
      .slice(0, 8);
  }
}

function extractJson(text: string): unknown {
  const trimmed = text.trim().replace(/^```json\s*|\s*```$/g, "");
  try {
    return JSON.parse(trimmed);
  } catch {
    const start = trimmed.indexOf("{");
    const end = trimmed.lastIndexOf("}");
    if (start < 0 || end <= start) return null;
    try {
      return JSON.parse(trimmed.slice(start, end + 1));
    } catch {
      return null;
    }
  }
}
