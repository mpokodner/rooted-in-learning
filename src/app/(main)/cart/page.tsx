import type { Metadata } from "next";
import CartView from "@/components/shop/CartView";
import { isShopOpen, SHOP_OPENS_LABEL } from "@/lib/commerce";

export const metadata: Metadata = {
  title: "Your cart",
  description: "Review the Rooted Foundations lessons in your cart.",
  robots: "noindex, nofollow",
};

export const dynamic = "force-dynamic";

export default function CartPage() {
  return (
    <section className="section">
      <div className="container">
        <h1 className="h-lg mb-4">Your cart</h1>
        <CartView shopOpen={isShopOpen()} opensLabel={SHOP_OPENS_LABEL} />
      </div>
    </section>
  );
}
