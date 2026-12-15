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
};

/** Launch catalog. Empty until real covers and prices are ready. */
export const shopProducts: ShopProduct[] = [];

export function formatPrice(cents: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(cents / 100);
}
