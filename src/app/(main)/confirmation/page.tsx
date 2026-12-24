import type { Metadata } from "next";
import Link from "next/link";
import ClearCartOnMount from "@/components/shop/ClearCartOnMount";
import { createServerSupabaseClient } from "@/lib/supabase-server";

export const metadata: Metadata = {
  title: "Thank you for your order",
  description: "Your Rooted Foundations order is confirmed.",
  robots: "noindex, nofollow",
};

export const dynamic = "force-dynamic";

async function findOrderNumber(sessionId: string | undefined): Promise<string | null> {
  if (!sessionId || !/^cs_[A-Za-z0-9_]+$/.test(sessionId)) return null;
  try {
    const supabase = createServerSupabaseClient();
    const { data } = await supabase
      .from("orders")
      .select("order_number")
      .eq("stripe_checkout_session_id", sessionId)
      .maybeSingle();
    return (data?.order_number as string | undefined) ?? null;
  } catch (error) {
    console.error("ConfirmationPage.findOrderNumber", { error });
    return null;
  }
}

export default async function ConfirmationPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string | string[] }>;
}) {
  const params = await searchParams;
  const sessionId = Array.isArray(params.session_id) ? params.session_id[0] : params.session_id;
  const orderNumber = await findOrderNumber(sessionId);

  return (
    <section className="section">
      <ClearCartOnMount />
      <div className="container container--narrow text-center">
        <span className="rf-eyebrow">Order confirmed</span>
        <h1 className="h-lg mt-3">Thank you. Your lessons are on the way.</h1>
        {orderNumber ? (
          <p className="lead mt-3">
            Your order number is <strong>{orderNumber}</strong>.
          </p>
        ) : (
          <p className="lead mt-3">Your payment went through. Your receipt is in your inbox.</p>
        )}

        <div className="card mt-4" style={{ padding: "1.5rem", textAlign: "left" }}>
          <h2 className="h-md">What happens next</h2>
          <ul className="tick-list mt-3">
            <li>An email with your download links arrives within a few minutes.</li>
            <li>Each link works for 7 days and up to 5 downloads. Save the files somewhere you&apos;ll find them.</li>
            <li>Every product is licensed for one classroom. Buying for a team? Reply to the email and I&apos;ll set it up.</li>
            <li>
              Questions or a missing email? Write to{" "}
              <a href="mailto:admin@therootedlearner.com">admin@therootedlearner.com</a>.
            </li>
          </ul>
        </div>

        <div className="btn-row mt-4" style={{ justifyContent: "center" }}>
          <Link href="/shop" className="btn btn-primary">
            Back to the shop
          </Link>
          <Link href="/free" className="btn btn-outline">
            Get the free starter
          </Link>
        </div>
      </div>
    </section>
  );
}
