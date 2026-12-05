export function familyIdFromSku(sku: string): string {
  return sku
    .trim()
    .replace(/^GHAR-/i, "")
    .replace(/-\d+$/, "")
    .toLowerCase();
}
