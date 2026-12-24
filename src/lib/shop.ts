export const COLLECTION_NAME = "Rooted Foundations";

export const seriesTiles = [
  {
    name: "Word Roots Lab",
    line: "Morphology routines that sit alongside your core ELA.",
    tone: "ela",
  },
  {
    name: "Data Roots",
    line: "Math and data routines that sit alongside your core curriculum.",
    tone: "math",
  },
  {
    name: "Rooted Rhythms",
    line: "Short SEL openings and closings for the day.",
    tone: "sel",
  },
  {
    name: "Rooted Readers",
    line: "High-interest reading that keeps the grade-level text in reach.",
    tone: "read",
  },
] as const;

export type ShopSubject = "ELA" | "Math";

export type ShopProduct = {
  slug: string;
  name: string;
  description: string;
  priceCents: number;
  imageUrl: string;
  imageAlt: string;
  gradeLabel: string;
  subject: ShopSubject;
  isNew: boolean;
  domain?: string;
  /**
   * The product's id in the Supabase products table. Add it when the product
   * has a Stripe price and a download file; the card then shows Add to cart.
   * Checkout reads the price from the database, never from this file.
   */
  productId?: string;
};

/** What the cart stores for a product. */
export type CartProduct = {
  id: string;
  name: string;
  price: number; // cents
  gradeLabel?: string;
};

/** Launch catalog. Empty until real covers and prices are ready. */
export const shopProducts: ShopProduct[] = [];

export function formatPrice(cents: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(cents / 100);
}
