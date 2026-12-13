"use client";

import Link from "next/link";
import { useCart } from "@/hooks/useCart";
import type { Product } from "@/types";
import type { ShopProduct } from "@/lib/shop";
import { track } from "@/lib/analytics";

type Props = {
  product: ShopProduct;
  shopOpen: boolean;
  opensLabel: string;
};

export default function AddToCartButton({ product, shopOpen, opensLabel }: Props) {
  const { items, addItem, loading } = useCart();
  const inCart = items.some((i) => i.product_id === product.id);

  if (!shopOpen) {
    return (
      <button type="button" className="btn btn-outline" disabled aria-disabled="true">
        Available {opensLabel}
      </button>
    );
  }

  if (inCart) {
    return (
      <Link href="/cart" className="btn btn-outline">
        In your cart · View cart
      </Link>
    );
  }

  return (
    <button
      type="button"
      className="btn btn-primary"
      disabled={loading}
      onClick={async () => {
        try {
          await addItem(product as unknown as Product, 1);
          track("add_to_cart", { location: "shop", content_category: product.series || product.category });
        } catch (error) {
          console.error("AddToCartButton.add", { productId: product.id, error });
        }
      }}
    >
      Add to cart
    </button>
  );
}
