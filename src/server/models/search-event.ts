import { Schema, model, models, type InferSchemaType, type Model, Types } from "mongoose";

const searchEventSchema = new Schema(
  {
    searchId: { type: Schema.Types.ObjectId, ref: "SearchQuery", required: true, index: true },
    productId: { type: Schema.Types.ObjectId, ref: "Product" },
    eventType: {
      type: String,
      enum: ["impression", "click", "add_to_cart", "purchase"],
      required: true,
    },
    position: { type: Number },
    sessionId: { type: String, default: "" },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);

searchEventSchema.index({ eventType: 1, createdAt: -1 });

export type SearchEventDoc = InferSchemaType<typeof searchEventSchema> & {
  searchId: Types.ObjectId;
};

export const SearchEvent: Model<SearchEventDoc> =
  (models.SearchEvent as Model<SearchEventDoc>) ||
  model<SearchEventDoc>("SearchEvent", searchEventSchema);
