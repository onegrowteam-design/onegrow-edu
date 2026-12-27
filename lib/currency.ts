export type Currency = "INR" | "USD";

export function formatPrice(amountInr: number, amountUsd: number, currency: Currency): string {
  if (currency === "INR") {
    return `₹${amountInr.toLocaleString("en-IN")}`;
  }
  return `$${amountUsd.toLocaleString("en-US")}`;
}

export function discountPercent(price: number, originalPrice: number): number {
  if (originalPrice <= price) return 0;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
}
