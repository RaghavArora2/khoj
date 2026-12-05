import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";

const creditLedgerSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    type: { type: String, enum: ["grant", "purchase", "debit", "refund"], required: true },
    amount: { type: Number, required: true },
    reason: { type: String, default: "" },
    stripeSessionId: { type: String },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);

export type CreditLedgerDoc = InferSchemaType<typeof creditLedgerSchema>;

export const CreditLedger: Model<CreditLedgerDoc> =
  (models.CreditLedger as Model<CreditLedgerDoc>) ||
  model<CreditLedgerDoc>("CreditLedger", creditLedgerSchema);
