import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";

const productSchema = new Schema(
  {
    sku: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true },
    description: { type: String, required: true },
    category: { type: String, required: true, index: true },
    subcategory: { type: String, required: true },
    brand: { type: String, required: true },
    price: { type: Number, required: true },
    currency: { type: String, default: "INR" },
    images: { type: [String], default: [] },
    attributes: { type: Schema.Types.Mixed, default: {} },
    synonyms: { type: [String], default: [] },
    tags: { type: [String], default: [] },
    searchableText: { type: String, required: true },
    embedding: { type: [Number], default: undefined },
    inStock: { type: Boolean, default: true },
    rating: { type: Number, default: 4.2 },
    reviewCount: { type: Number, default: 0 },
  },
  { timestamps: true },
);

productSchema.index({ searchableText: "text" });
productSchema.index({ category: 1, subcategory: 1 });

export type ProductDoc = InferSchemaType<typeof productSchema>;

export const Product: Model<ProductDoc> =
  (models.Product as Model<ProductDoc>) || model<ProductDoc>("Product", productSchema);
