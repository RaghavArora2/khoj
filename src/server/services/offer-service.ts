import type { OfferCompare, RetailerOfferView } from "@/lib/types";
import { LIVE_STORES, OFFER_DISCLAIMER } from "../catalog/offers";

export class OfferService {
  linksFor(term: string): OfferCompare | null {
    const searchTerm = term.trim();
    if (!searchTerm) return null;
    const encoded = encodeURIComponent(searchTerm);
    const offers: RetailerOfferView[] = LIVE_STORES.map((store) => ({
      retailerId: store.id,
      retailerName: store.name,
      etaLabel: store.etaLabel,
      price: null,
      currency: "INR",
      inStock: null,
      url: store.href(encoded),
    }));
    return { familyId: "", sku: "", searchTerm, offers, disclaimer: OFFER_DISCLAIMER };
  }
}

export const offerService = new OfferService();
