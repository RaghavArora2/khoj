import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";

const searchQuerySchema = new Schema(
  {
    query: { type: String, required: true },
    normalizedQuery: { type: String, required: true, index: true },
    mode: { type: String, enum: ["khoj", "traditional"], required: true },
    interpretedIntent: { type: Schema.Types.Mixed, default: null },
    canonicalProduct: { type: String, default: "" },
    confidence: { type: Number, default: 0 },
    interpretationSource: { type: String, enum: ["model", "fallback", "confirmed"], default: "fallback" },
    resultIds: { type: [String], default: [] },
    resultCount: { type: Number, default: 0 },
    zeroResult: { type: Boolean, default: false },
    latencyMs: { type: Number, default: 0 },
    sessionId: { type: String, default: "" },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);

searchQuerySchema.index({ createdAt: -1 });
searchQuerySchema.index({ canonicalProduct: 1 });

export type SearchQueryDoc = InferSchemaType<typeof searchQuerySchema>;

export const SearchQuery: Model<SearchQueryDoc> =
  (models.SearchQuery as Model<SearchQueryDoc>) ||
  model<SearchQueryDoc>("SearchQuery", searchQuerySchema);
