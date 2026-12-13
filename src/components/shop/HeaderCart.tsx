"use client";

import Link from "next/link";
import { useCart } from "@/hooks/useCart";

export default function HeaderCart() {
  const { itemCount } = useCart();
  const label = itemCount > 0 ? `Cart, ${itemCount} item${itemCount === 1 ? "" : "s"}` : "Cart";
  return (
    <Link href="/cart" className="header-cart" aria-label={label}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M6 7h12l-1 12H7L6 7Z" />
        <path d="M9 7a3 3 0 0 1 6 0" />
      </svg>
      {itemCount > 0 ? (
        <span className="header-cart-count" aria-hidden="true">
          {itemCount}
        </span>
      ) : null}
    </Link>
  );
}
