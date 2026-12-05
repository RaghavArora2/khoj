import { Types } from "mongoose";
import { normalizeQuery } from "@/lib/utils";
import type { ProductIntent } from "@/lib/types";
import { familyIdFromSku } from "../catalog/sku";
import { ConfirmedIntent } from "../models/confirmed-intent";
import { Product } from "../models/product";
import { SearchQuery } from "../models/search-query";

export type ConfirmedMatch = {
  intent: ProductIntent;
  productId: string;
  familyId: string;
};

export class ConfirmService {
  async lookup(query: string): Promise<ConfirmedMatch | null> {
    const normalizedQuery = normalizeQuery(query);
    if (!normalizedQuery) return null;
    const doc = await ConfirmedIntent.findOne({ normalizedQuery }).lean();
    if (!doc?.intent) return null;
    if (doc.confirmations < 1 || doc.confirmations <= (doc.rejections ?? 0)) return null;
    return {
      intent: doc.intent as ProductIntent,
      productId: doc.productId ?? "",
      familyId: doc.familyId ?? "",
    };
  }

  async record(input: {
    searchId: string;
    productId?: string;
    wanted: boolean;
  }): Promise<{ recorded: boolean; remembered: boolean }> {
    if (!Types.ObjectId.isValid(input.searchId)) return { recorded: false, remembered: false };

    const search = await SearchQuery.findById(input.searchId).lean();
    if (!search) return { recorded: false, remembered: false };

    const normalizedQuery = search.normalizedQuery || normalizeQuery(search.query);
    const productId =
      input.productId && search.resultIds.includes(input.productId) ? input.productId : search.resultIds[0] ?? "";

    if (!input.wanted) {
      await ConfirmedIntent.updateOne({ normalizedQuery }, { $inc: { rejections: 1 } });
      return { recorded: true, remembered: false };
    }

    if (!search.interpretedIntent) return { recorded: false, remembered: false };

    let familyId = "";
    if (productId && Types.ObjectId.isValid(productId)) {
      const product = await Product.findById(productId).lean();
      if (product) familyId = familyIdFromSku(product.sku);
    }

    await ConfirmedIntent.findOneAndUpdate(
      { normalizedQuery },
      {
        $set: {
          query: search.query,
          intent: search.interpretedIntent,
          productId,
          familyId,
        },
        $inc: { confirmations: 1 },
      },
      { upsert: true },
    );
    return { recorded: true, remembered: true };
  }
}

export const confirmService = new ConfirmService();
