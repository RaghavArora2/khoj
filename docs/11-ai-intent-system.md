# AI Intent System

## Role

Turn a raw shopper string into a structured `ProductIntent` that search and analytics can use.

The model does **not** pick products. It names the job and the likely product type. Retrieval stays grounded in the catalog.

---

## ProductIntent

```ts
type ProductIntent = {
  intent: "find_product" | "find_category" | "unknown";
  canonicalProduct: string;      // English commercial-ish name
  category: string;
  subcategory?: string;
  useCase: string;
  synonyms: string[];            // English + common vernacular
  attributes: Record<string, string>;
  language: "en" | "hi" | "hinglish" | "mixed" | "unknown";
  confidence: number;            // 0–1
  explanationCues: string[];     // short phrases for "Based on:"
};
```

Example (illustrative, not a hardcoded path):

```json
{
  "intent": "find_product",
  "canonicalProduct": "utensil basket",
  "category": "kitchen",
  "subcategory": "storage",
  "useCase": "holding washed dishes and utensils",
  "synonyms": ["utensil basket", "dish basket", "bartan basket", "utensil holder", "kitchen organizer"],
  "attributes": { "context": "kitchen" },
  "language": "hinglish",
  "confidence": 0.91,
  "explanationCues": ["tokri", "bartan rakhne", "kitchen"]
}
```

---

## Provider abstraction

All model I/O goes through `AiProvider`:

```ts
interface AiProvider {
  interpretQuery(input: InterpretInput): Promise<ProductIntent>;
  embed(texts: string[]): Promise<number[][]>;
}
```

`OpenAiProvider` is the first implementation (`gpt-4o-mini` or equivalent for intent, `text-embedding-3-small` for vectors).

No route handler, React component, or ranking function imports the OpenAI SDK.

---

## Prompt policy

- System prompt describes the job: ecommerce query understanding for catalogs that use English commercial names.
- Ask for strict JSON matching `ProductIntent`.
- Few-shot examples must be **diverse** and must **not** include the brief's hero query as a special case. If we show utensil-basket as a shot, it is one of many household examples, not a privileged path.
- Instruct the model to produce catalog-facing English synonyms, not only a translation.
- Instruct it to set low confidence when the query is ambiguous.

The implementation must generalize. Adding a new category should not require a new `if`.

---

## Fallback

If the provider throws or times out:

- `IntentService` returns a lexical intent: tokens as the query, `confidence` low, `canonicalProduct` empty or raw query.
- Search continues in degraded mode.
- API flags `interpretationSource: "model" | "fallback"`.

Tests can inject a fake `AiProvider`. Production does not ship canned answers for known strings.

---

## Caching

Normalize: trim, lowercase, collapse whitespace.

Cache key: normalized query.  
Value: `ProductIntent` + query embedding.

In-process LRU for the MVP. This makes demos repeatable and cheap.

---

## What the model must not do

- Invent prices or brands as facts
- Return product IDs
- Write long marketing copy
- Refuse vernacular or informal language
- Assume a single hardcoded catalog of 20 items

---

## Image and voice (later)

Both should produce the same `ProductIntent` (plus `source: "image" | "voice"`). Search does not change. That is why intent is a separate service.
