import { NextResponse, type NextRequest } from "next/server";
import { createCheckoutSession } from "@/lib/stripe";
import { createClient, createServerSupabaseClient } from "@/lib/supabase-server";
import { isShopOpen, MAX_QUANTITY_PER_PRODUCT, SHOP_OPENS_LABEL } from "@/lib/commerce";
import { isAllowedCheckoutUrl } from "@/lib/safe-url";

/**
 * POST /api/checkout
 * Creates a Stripe Checkout session for the user's cart.
 */
export async function POST(request: NextRequest) {
  try {
    if (!isShopOpen()) {
      return NextResponse.json(
        {
          success: false,
          error: `The shop opens ${SHOP_OPENS_LABEL}.`,
          code: "COMMERCE_DISABLED",
        },
        { status: 503 }
      );
    }

    const body = await request.json();
    const { items, successUrl, cancelUrl } = body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { success: false, error: "Cart is empty.", code: "CART_EMPTY" },
        { status: 400 }
      );
    }

    if (items.length > 50) {
      return NextResponse.json(
        { success: false, error: "Too many items in one order." },
        { status: 400 }
      );
    }

    const rawIds = items.map((item: { product_id?: unknown }) => item?.product_id);
    if (rawIds.some((id: unknown) => typeof id !== "string" || !id)) {
      return NextResponse.json(
        { success: false, error: "Each item must include a product_id." },
        { status: 400 }
      );
    }
    // Digital licenses: one of each product per order, whatever the client sent.
    const productIds = Array.from(new Set(rawIds as string[]));

    const supabase = createServerSupabaseClient();
    const { data: products, error: dbError } = await supabase
      .from("products")
      .select("id, stripe_price_id, active")
      .in("id", productIds);

    if (dbError || !products) {
      console.error("Product lookup error:", dbError);
      return NextResponse.json(
        { success: false, error: "Failed to validate products." },
        { status: 500 }
      );
    }

    const productMap = new Map(products.map((p) => [p.id, p]));
    const errors: string[] = [];

    for (const id of productIds) {
      const product = productMap.get(id);
      if (!product) {
        errors.push(`Product not found: ${id}`);
      } else if (!product.active) {
        errors.push(`Product is no longer available: ${id}`);
      } else if (!product.stripe_price_id) {
        errors.push(`Product is not configured for purchase: ${id}`);
      }
    }

    if (errors.length > 0) {
      return NextResponse.json(
        { success: false, error: errors[0] },
        { status: 400 }
      );
    }

    const lineItems = productIds.map((id) => ({
      priceId: productMap.get(id)!.stripe_price_id as string,
      quantity: MAX_QUANTITY_PER_PRODUCT,
    }));

    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.therootedlearner.com";
    const defaultSuccess = `${siteUrl}/confirmation?session_id={CHECKOUT_SESSION_ID}`;
    const defaultCancel = `${siteUrl}/cart`;
    const resolvedSuccess =
      typeof successUrl === "string" && isAllowedCheckoutUrl(successUrl, siteUrl)
        ? successUrl
        : defaultSuccess;
    const resolvedCancel =
      typeof cancelUrl === "string" && isAllowedCheckoutUrl(cancelUrl, siteUrl)
        ? cancelUrl
        : defaultCancel;

    const authClient = await createClient();
    const user = authClient
      ? (await authClient.auth.getUser()).data.user
      : null;

    const session = await createCheckoutSession({
      lineItems,
      successUrl: resolvedSuccess,
      cancelUrl: resolvedCancel,
      metadata: {
        user_id: user?.id || "",
      },
    });

    return NextResponse.json({
      success: true,
      data: { sessionId: session.id, url: session.url },
    });
  } catch (error) {
    console.error("Checkout error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to create checkout session.",
        code: "CHECKOUT_FAILED",
      },
      { status: 500 }
    );
  }
}
