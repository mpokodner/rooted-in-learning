import { createClient as createRawClient } from "@supabase/supabase-js";
import type { Product } from "@/types";

/**
 * Rooted Foundations series. Names wait on the USPTO search (DECISIONS.md);
 * change them here and every page follows.
 * Accent tokens follow Design system §2a starting points (colors TBD).
 */
export const SERIES = [
  {
    slug: "word-roots-lab",
    name: "Word Roots Lab",
    subject: "ELA",
    line: "How words are built, and why that's how strong readers read.",
    body: "Morphology units for grades 3–8 that slot beside the reading block you already teach.",
    accent: "var(--terracotta)",
  },
  {
    slug: "data-roots",
    name: "Data Roots",
    subject: "Math",
    line: "The math underneath AI, inside the standards you already teach.",
    body: "Statistics and data lessons built on the Common Core codes students are assessed on.",
    accent: "var(--earth-light)",
  },
  {
    slug: "root-and-rise",
    name: "Root & Rise",
    subject: "SEL",
    line: "Predictable, safe starts and finishes that slot into any lesson.",
    body: "Trauma-informed openings, check-ins and closings that take five minutes or less.",
    accent: "var(--terracotta-light)",
  },
  {
    slug: "rooted-readers",
    name: "Rooted Readers",
    subject: "ELA",
    line: "Book guides that build readers, not worksheets.",
    body: "Guides for whole-class and small-group reading, rebuilt on the Rooted Lesson Arc.",
    accent: "var(--earth)",
  },
] as const;

export type SeriesSlug = (typeof SERIES)[number]["slug"];

export type ShopProduct = Pick<
  Product,
  | "id"
  | "name"
  | "slug"
  | "description"
  | "price"
  | "compare_at_price"
  | "category"
  | "images"
  | "series"
  | "focus_area"
  | "grade_min"
  | "grade_max"
  | "has_digital"
  | "has_printable"
  | "ml_support"
  | "featured"
>;

const PRODUCT_COLUMNS =
  "id, name, slug, description, price, compare_at_price, category, images, series, focus_area, grade_min, grade_max, has_digital, has_printable, ml_support, featured";

/**
 * Active products only, read with the public anon key so RLS decides what
 * is visible. Products stay inactive until each one passes the QA checklist
 * and has a download file; until then the shop shows the launch state.
 */
export async function getShopProducts(): Promise<ShopProduct[]> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return [];
  try {
    const supabase = createRawClient(url, key, { auth: { persistSession: false } });
    const { data, error } = await supabase
      .from("products")
      .select(PRODUCT_COLUMNS)
      .eq("active", true)
      .order("featured", { ascending: false })
      .order("created_at", { ascending: false });
    if (error) {
      console.error("getShopProducts", { error: error.message });
      return [];
    }
    return (data ?? []) as ShopProduct[];
  } catch (error) {
    console.error("getShopProducts", { error });
    return [];
  }
}

export function gradeLabel(min: number | null, max: number | null): string | null {
  if (min == null && max == null) return null;
  if (min != null && max != null && min !== max) return `Grades ${min}–${max}`;
  return `Grade ${min ?? max}`;
}

export function seriesName(slug: string | null): string | null {
  if (!slug) return null;
  return SERIES.find((s) => s.slug === slug)?.name ?? null;
}

export function formatCents(cents: number): string {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(cents / 100);
}
