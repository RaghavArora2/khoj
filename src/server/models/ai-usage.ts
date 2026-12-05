import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";

const aiUsageSchema = new Schema(
  {
    model: { type: String, required: true },
    purpose: { type: String, enum: ["intent", "embed", "recommend"], required: true },
    promptTokens: { type: Number, default: 0 },
    completionTokens: { type: Number, default: 0 },
    estimatedUsd: { type: Number, required: true },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);

aiUsageSchema.index({ createdAt: -1 });

export type AiUsageDoc = InferSchemaType<typeof aiUsageSchema>;

export const AiUsage: Model<AiUsageDoc> =
  (models.AiUsage as Model<AiUsageDoc>) || model<AiUsageDoc>("AiUsage", aiUsageSchema);
