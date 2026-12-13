"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { createClient } from "@/lib/supabase";
import { useAuth } from "./useAuth";
import type { CartItem, Product } from "@/types";

const CART_EVENT = "ril-cart-change";

function announceCartChange() {
  try {
    window.dispatchEvent(new Event(CART_EVENT));
  } catch {
    // window unavailable (server render)
  }
}

/**
 * Shopping cart hook.
 * - Digital licenses: one of each product. Adding a product that is already
 *   in the cart leaves it as is.
 * - Every instance re-reads the cart when another instance changes it, so the
 *   header count stays in step with the shop and cart pages.
 * - Authenticated users: cart stored in Supabase (syncs across devices)
 * - Guests: cart stored in localStorage
 */
export function useCart() {
  const supabase = useMemo(() => createClient(), []);
  const { user, isAuthenticated } = useAuth();
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);

  // ─── Fetch cart items ───
  const fetchCart = useCallback(async () => {
    setLoading(true);

    if (isAuthenticated && user && supabase) {
      // Fetch from Supabase
      const { data } = await supabase
        .from("cart_items")
        .select("*, product:products(*)")
        .eq("user_id", user.id);

      setItems((data as CartItem[]) || []);
    } else {
      // Fetch from localStorage
      try {
        const stored = localStorage.getItem("ril_cart");
        const parsed = stored ? JSON.parse(stored) : [];
        setItems(Array.isArray(parsed) ? parsed : []);
      } catch {
        setItems([]);
      }
    }

    setLoading(false);
  }, [isAuthenticated, user, supabase]);

  useEffect(() => {
    // Deferred so the first read doesn't set state synchronously in the effect.
    void Promise.resolve().then(fetchCart);
    const onChange = () => {
      fetchCart();
    };
    window.addEventListener(CART_EVENT, onChange);
    window.addEventListener("storage", onChange);
    return () => {
      window.removeEventListener(CART_EVENT, onChange);
      window.removeEventListener("storage", onChange);
    };
  }, [fetchCart]);

  // ─── Add to cart ───
  async function addItem(product: Product, quantity: number = 1) {
    if (items.some((i) => i.product_id === product.id)) {
      return;
    }
    if (isAuthenticated && user && supabase) {
      await supabase.from("cart_items").insert({
        user_id: user.id,
        product_id: product.id,
        quantity: Math.min(quantity, 1),
      });
    } else {
      // localStorage cart
      const newItem: CartItem = {
        id: crypto.randomUUID(),
        user_id: "guest",
        product_id: product.id,
        quantity: Math.min(quantity, 1),
        created_at: new Date().toISOString(),
        product,
      };
      const updated = [...items, newItem];
      localStorage.setItem("ril_cart", JSON.stringify(updated));
      setItems(updated);
      announceCartChange();
      return;
    }

    await fetchCart();
    announceCartChange();
  }

  // ─── Update quantity ───
  async function updateQuantity(itemId: string, quantity: number) {
    if (quantity <= 0) {
      return removeItem(itemId);
    }

    if (isAuthenticated && supabase) {
      await supabase
        .from("cart_items")
        .update({ quantity })
        .eq("id", itemId);
    } else {
      const updated = items.map((i) =>
        i.id === itemId ? { ...i, quantity } : i
      );
      localStorage.setItem("ril_cart", JSON.stringify(updated));
      setItems(updated);
      announceCartChange();
      return;
    }

    await fetchCart();
    announceCartChange();
  }

  // ─── Remove from cart ───
  async function removeItem(itemId: string) {
    if (isAuthenticated && supabase) {
      await supabase.from("cart_items").delete().eq("id", itemId);
    } else {
      const updated = items.filter((i) => i.id !== itemId);
      localStorage.setItem("ril_cart", JSON.stringify(updated));
      setItems(updated);
      announceCartChange();
      return;
    }

    await fetchCart();
    announceCartChange();
  }

  // ─── Clear cart ───
  async function clearCart() {
    if (isAuthenticated && user && supabase) {
      await supabase.from("cart_items").delete().eq("user_id", user.id);
    } else {
      localStorage.removeItem("ril_cart");
    }
    setItems([]);
    announceCartChange();
  }

  // ─── Computed values ───
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce(
    (sum, item) => sum + (item.product?.price ?? 0) * item.quantity,
    0
  );

  return {
    items,
    loading,
    itemCount,
    subtotal,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
    refetch: fetchCart,
  };
}
