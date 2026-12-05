import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";

const catalogInsightSchema = new Schema(
  {
    normalizedQuery: { type: String, required: true, unique: true },
    sampleQuery: { type: String, required: true },
    inferredIntent: { type: String, default: "" },
    category: { type: String, default: "" },
    suggestedSynonyms: { type: [String], default: [] },
    catalogTerms: { type: [String], default: [] },
    opportunity: { type: String, default: "" },
    frequency: { type: Number, default: 0 },
    avgConfidence: { type: Number, default: 0 },
    zeroResultCount: { type: Number, default: 0 },
    clickCount: { type: Number, default: 0 },
  },
  { timestamps: true },
);

catalogInsightSchema.index({ frequency: -1 });

export type CatalogInsightDoc = InferSchemaType<typeof catalogInsightSchema>;

export const CatalogInsight: Model<CatalogInsightDoc> =
  (models.CatalogInsight as Model<CatalogInsightDoc>) ||
  model<CatalogInsightDoc>("CatalogInsight", catalogInsightSchema);
