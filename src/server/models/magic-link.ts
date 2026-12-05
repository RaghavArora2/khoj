import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";

const magicLinkSchema = new Schema(
  {
    email: { type: String, required: true, lowercase: true, trim: true, index: true },
    tokenHash: { type: String, required: true, unique: true },
    ipHash: { type: String, default: "" },
    next: { type: String, default: "" },
    expiresAt: { type: Date, required: true, index: true },
    consumedAt: { type: Date },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);

magicLinkSchema.index({ createdAt: 1 }, { expireAfterSeconds: 60 * 60 * 24 });

export type MagicLinkDoc = InferSchemaType<typeof magicLinkSchema>;

export const MagicLink: Model<MagicLinkDoc> =
  (models.MagicLink as Model<MagicLinkDoc>) || model<MagicLinkDoc>("MagicLink", magicLinkSchema);
