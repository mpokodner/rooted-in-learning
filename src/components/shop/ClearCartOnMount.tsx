"use client";

import { useEffect, useRef } from "react";
import { useCart } from "@/hooks/useCart";

/** Empties the cart once after a successful Stripe checkout. */
export default function ClearCartOnMount() {
  const { clearCart, loading } = useCart();
  const done = useRef(false);
  useEffect(() => {
    if (loading || done.current) return;
    done.current = true;
    clearCart().catch((error) => console.error("ClearCartOnMount", { error }));
  }, [loading, clearCart]);
  return null;
}
