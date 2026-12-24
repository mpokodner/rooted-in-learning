"use client";

import Link from "next/link";
import { useCart } from "@/hooks/useCart";
import type { Product } from "@/types";
import type { CartProduct } from "@/lib/shop";
import { track } from "@/lib/analytics";

type Props = {
  product: CartProduct;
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
          // The cart only reads id, name, price and gradeLabel.
          await addItem(product as unknown as Product, 1);
          track("add_to_cart", { location: "shop", content_category: "shop" });
        } catch (error) {
          console.error("AddToCartButton.add", { productId: product.id, error });
        }
      }}
    >
      Add to cart
    </button>
  );
}
