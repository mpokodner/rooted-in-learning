/**
 * On-site checkout stays off until NEXT_PUBLIC_COMMERCE_ENABLED is "true".
 * The public shop stays on the launch list until NEXT_PUBLIC_SHOP_OPEN is "true".
 * Stripe webhook + download-token APIs stay in place either way.
 */
export function isOnSiteCheckoutEnabled(): boolean {
  return process.env.NEXT_PUBLIC_COMMERCE_ENABLED === "true";
}
