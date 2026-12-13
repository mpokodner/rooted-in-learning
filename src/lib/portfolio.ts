import { createHmac, timingSafeEqual } from "node:crypto";

/**
 * Portfolio (/portfolio) — a private build log.
 *
 * Who sees what:
 *  - Admin (signed in at /admin/login): every project, drafts included.
 *  - Anyone with the portfolio password: projects marked "ready".
 *  - Everyone else: a password box, unless PORTFOLIO_PUBLIC=true.
 */

export const PORTFOLIO_COOKIE = "ril_portfolio";
export const PORTFOLIO_COOKIE_MAX_AGE = 60 * 60 * 24 * 30; // 30 days

export const PORTFOLIO_CATEGORIES = [
  { value: "curriculum", label: "Curriculum" },
  { value: "product", label: "Teacher product" },
  { value: "tool", label: "Tool or software" },
  { value: "writing", label: "Writing and PD" },
  { value: "other", label: "Other" },
] as const;

export type PortfolioCategory = (typeof PORTFOLIO_CATEGORIES)[number]["value"];
export type PortfolioStatus = "draft" | "ready";

export type PortfolioProject = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  details: string;
  category: PortfolioCategory;
  role: string;
  period: string;
  link_url: string | null;
  link_label: string | null;
  tags: string[];
  status: PortfolioStatus;
  ownership_cleared: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
};

export function categoryLabel(value: string): string {
  return PORTFOLIO_CATEGORIES.find((c) => c.value === value)?.label ?? "Other";
}

export function isPortfolioPublic(): boolean {
  return process.env.PORTFOLIO_PUBLIC === "true";
}

/**
 * The cookie holds an HMAC of a fixed string keyed by the password, so
 * changing PORTFOLIO_PASSWORD signs everyone out without a database.
 */
export function portfolioAccessToken(password: string | undefined = process.env.PORTFOLIO_PASSWORD): string | null {
  if (!password) return null;
  return createHmac("sha256", password).update("ril-portfolio-v1").digest("hex");
}

function safeEqual(a: string, b: string): boolean {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  return ab.length === bb.length && timingSafeEqual(ab, bb);
}

export function isValidAccessCookie(value: string | undefined): boolean {
  const expected = portfolioAccessToken();
  if (!expected || !value) return false;
  return safeEqual(value, expected);
}

export function isCorrectPassword(attempt: string): boolean {
  const password = process.env.PORTFOLIO_PASSWORD;
  if (!password || !attempt) return false;
  // Compare HMACs so lengths always match.
  return safeEqual(portfolioAccessToken(attempt)!, portfolioAccessToken(password)!);
}

/** Which statuses a viewer may see. */
export function visibleStatuses(viewer: { isAdmin: boolean }): PortfolioStatus[] {
  return viewer.isAdmin ? ["draft", "ready"] : ["ready"];
}

export type ProjectValidation =
  | { ok: true; value: Omit<PortfolioProject, "id" | "created_at" | "updated_at"> }
  | { ok: false; error: string };

const CATEGORY_VALUES = PORTFOLIO_CATEGORIES.map((c) => c.value) as string[];

export function parseProjectForm(formData: FormData): ProjectValidation {
  const text = (name: string) => String(formData.get(name) ?? "").trim();

  const title = text("title");
  if (!title) return { ok: false, error: "Add a title." };

  const slug = (text("slug") || title)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  if (!slug) return { ok: false, error: "The web address needs letters or numbers." };

  const category = text("category") || "curriculum";
  if (!CATEGORY_VALUES.includes(category)) return { ok: false, error: "Pick a category." };

  const status = text("status") === "ready" ? "ready" : "draft";
  const ownership_cleared = formData.get("ownership_cleared") === "on";

  if (category === "tool" && status === "ready" && !ownership_cleared) {
    return {
      ok: false,
      error: "Tool projects stay in Draft until the ownership agreement is signed. Tick the box once it is.",
    };
  }

  const link_url = text("link_url") || null;
  if (link_url && !/^https?:\/\//i.test(link_url)) {
    return { ok: false, error: "The link needs to start with https://" };
  }

  const sortRaw = text("sort_order");
  const sort_order = sortRaw ? Number.parseInt(sortRaw, 10) : 0;
  if (Number.isNaN(sort_order)) return { ok: false, error: "Order must be a whole number." };

  const tags = text("tags")
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean)
    .slice(0, 12);

  return {
    ok: true,
    value: {
      slug,
      title,
      summary: text("summary"),
      details: text("details"),
      category: category as PortfolioCategory,
      role: text("role"),
      period: text("period"),
      link_url,
      link_label: text("link_label") || null,
      tags,
      status,
      ownership_cleared,
      sort_order,
    },
  };
}
