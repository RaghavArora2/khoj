import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";

const recommendedSetSchema = new Schema(
  {
    termKey: { type: String, required: true, unique: true },
    term: { type: String, required: true },
    picks: { type: [Schema.Types.Mixed], default: [] },
  },
  { timestamps: { createdAt: true, updatedAt: true } },
);

recommendedSetSchema.index({ updatedAt: 1 });

export type RecommendedSetDoc = InferSchemaType<typeof recommendedSetSchema>;

export const RecommendedSet: Model<RecommendedSetDoc> =
  (models.RecommendedSet as Model<RecommendedSetDoc>) ||
  model<RecommendedSetDoc>("RecommendedSet", recommendedSetSchema);
