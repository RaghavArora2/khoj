import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";

const confirmedIntentSchema = new Schema(
  {
    query: { type: String, default: "" },
    normalizedQuery: { type: String, required: true, unique: true },
    intent: { type: Schema.Types.Mixed, default: null },
    productId: { type: String, default: "" },
    familyId: { type: String, default: "", index: true },
    confirmations: { type: Number, default: 0 },
    rejections: { type: Number, default: 0 },
  },
  { timestamps: true },
);

export type ConfirmedIntentDoc = InferSchemaType<typeof confirmedIntentSchema>;

export const ConfirmedIntent: Model<ConfirmedIntentDoc> =
  (models.ConfirmedIntent as Model<ConfirmedIntentDoc>) ||
  model<ConfirmedIntentDoc>("ConfirmedIntent", confirmedIntentSchema);
