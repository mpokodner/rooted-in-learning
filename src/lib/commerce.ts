/**
 * Shop gate for The Rooted Learner.
 *
 * Nothing is for sale before launch (DECISIONS.md, 2026-12-13). The shop
 * opens at midnight Eastern on January 26, 2027, and only if the
 * NEXT_PUBLIC_COMMERCE_ENABLED flag is also "true". Both must hold, so a
 * mistaken flag flip before launch still can't take a payment.
 *
 * The public shop page has its own switch, NEXT_PUBLIC_SHOP_OPEN (see
 * flags.shopOpen in src/config/site.ts), which controls whether the catalog
 * or the launch list shows.
 *
 * Stripe webhook + download-token APIs stay in place either way.
 */

/** Midnight, January 26, 2027, America/New_York (EST, UTC−5). */
export const SHOP_OPENS_AT = new Date("2027-01-26T05:00:00Z");

export const SHOP_OPENS_LABEL = "January 26, 2027";

/** Digital licenses are single-classroom; one of each product per order. */
export const MAX_QUANTITY_PER_PRODUCT = 1;

export function isOnSiteCheckoutEnabled(): boolean {
  return process.env.NEXT_PUBLIC_COMMERCE_ENABLED === "true";
}

export function hasLaunched(now: Date = new Date()): boolean {
  return now.getTime() >= SHOP_OPENS_AT.getTime();
}

/** True only when the launch date has passed AND the commerce flag is on. */
export function isShopOpen(now: Date = new Date()): boolean {
  return isOnSiteCheckoutEnabled() && hasLaunched(now);
}
