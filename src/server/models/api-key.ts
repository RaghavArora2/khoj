import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";

const apiKeySchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    name: { type: String, required: true },
    prefix: { type: String, required: true, index: true },
    hash: { type: String, required: true },
    lastUsedAt: { type: Date },
    revokedAt: { type: Date },
  },
  { timestamps: true },
);

export type ApiKeyDoc = InferSchemaType<typeof apiKeySchema>;

export const ApiKey: Model<ApiKeyDoc> =
  (models.ApiKey as Model<ApiKeyDoc>) || model<ApiKeyDoc>("ApiKey", apiKeySchema);
