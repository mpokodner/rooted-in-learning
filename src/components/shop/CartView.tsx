"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/hooks/useCart";
import { formatCents, gradeLabel } from "@/lib/shop";
import { track } from "@/lib/analytics";

type Props = {
  shopOpen: boolean;
  opensLabel: string;
};

export default function CartView({ shopOpen, opensLabel }: Props) {
  const { items, loading, subtotal, removeItem } = useCart();
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [error, setError] = useState("");

  async function handleCheckout() {
    setStatus("loading");
    setError("");
    try {
      track("begin_checkout", { location: "cart", content_category: "shop" });
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((i) => ({ product_id: i.product_id })),
        }),
      });
      const data = await res.json();
      if (res.ok && data.success && data.data?.url) {
        window.location.assign(data.data.url);
        return;
      }
      setStatus("error");
      setError(data.error || "Checkout isn't available right now. Please try again.");
    } catch (err) {
      console.error("CartView.checkout", { error: err });
      setStatus("error");
      setError("Checkout isn't available right now. Please try again.");
    }
  }

  if (loading) {
    return (
      <div className="card cart-card" aria-busy="true">
        <p className="muted">Loading your cart…</p>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="card cart-card text-center">
        <h2 className="h-md">Your cart is empty</h2>
        <p className="muted mt-3 mx-auto" style={{ maxWidth: "44ch" }}>
          {shopOpen
            ? "Browse Rooted Foundations lessons for grades 3–8 ELA and math."
            : `The shop opens ${opensLabel}. Get the free starter now and you'll hear the day it opens.`}
        </p>
        <div className="btn-row mt-4" style={{ justifyContent: "center" }}>
          <Link href="/shop" className="btn btn-primary">
            Browse the shop
          </Link>
          {!shopOpen ? (
            <Link href="/free" className="btn btn-outline">
              Get the free starter
            </Link>
          ) : null}
        </div>
      </div>
    );
  }

  return (
    <div className="cart-layout">
      <ul className="cart-list" aria-label="Items in your cart">
        {items.map((item) => {
          const p = item.product;
          const grades = p ? gradeLabel(p.grade_min, p.grade_max) : null;
          return (
            <li key={item.id} className="card cart-item">
              <div>
                <h2 className="cart-item-name">{p?.name ?? "Product"}</h2>
                <p className="muted cart-item-meta">
                  {[grades, "Digital download · single-classroom license"].filter(Boolean).join(" · ")}
                </p>
              </div>
              <div className="cart-item-side">
                <span className="cart-item-price">{formatCents(p?.price ?? 0)}</span>
                <button
                  type="button"
                  className="cart-remove"
                  onClick={() => removeItem(item.id)}
                  aria-label={`Remove ${p?.name ?? "item"} from cart`}
                >
                  Remove
                </button>
              </div>
            </li>
          );
        })}
      </ul>

      <aside className="card cart-summary" aria-label="Order summary">
        <h2 className="h-md">Summary</h2>
        <div className="cart-row">
          <span>Subtotal</span>
          <span>{formatCents(subtotal)}</span>
        </div>
        <p className="muted cart-fine">
          Secure payment by Stripe. Download links arrive by email right after you pay
          (7 days, 5 downloads each).
        </p>
        {shopOpen ? (
          <button
            type="button"
            className="btn btn-primary btn-lg cart-checkout"
            onClick={handleCheckout}
            disabled={status === "loading"}
          >
            {status === "loading" ? "Opening secure checkout…" : "Check out"}
          </button>
        ) : (
          <button type="button" className="btn btn-primary btn-lg cart-checkout" disabled aria-disabled="true">
            Checkout opens {opensLabel}
          </button>
        )}
        {status === "error" ? (
          <p className="starter-error" role="alert">
            {error}
          </p>
        ) : null}
        <p className="muted cart-fine">
          By checking out you agree to the <Link href="/terms">Terms of Use</Link>.
        </p>
      </aside>
    </div>
  );
}
