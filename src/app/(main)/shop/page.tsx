import Link from "next/link";
import type { CSSProperties } from "react";
import AddToCartButton from "@/components/shop/AddToCartButton";
import StarterSignup from "@/components/shop/StarterSignup";
import { isShopOpen, SHOP_OPENS_LABEL } from "@/lib/commerce";
import { formatCents, getShopProducts, gradeLabel, SERIES, seriesName } from "@/lib/shop";

export const revalidate = 300;

function accentFor(series: string | null): string {
  return SERIES.find((s) => s.slug === series)?.accent ?? "var(--earth)";
}

export default async function ShopPage() {
  const shopOpen = isShopOpen();
  const products = await getShopProducts();

  return (
    <>
      <section className="rf-hero" aria-labelledby="shop-heading">
        <div className="container">
          <span className="rf-eyebrow">Shop · Rooted Foundations</span>
          <h1 id="shop-heading" className="mt-3">
            Lessons that fit <em>beside</em> the curriculum you already teach.
          </h1>
          <p className="lead">
            Grades 3–8 ELA and math. Each lesson names the standard and the unit it supports,
            adds 10 to 20 minutes, and ends with a next step from your students&apos; answers.
            Digital downloads, priced for a teacher&apos;s own budget.
          </p>
          {!shopOpen ? (
            <p className="rf-launch-note" role="status">
              The shop opens {SHOP_OPENS_LABEL}. Get the free starter now and you&apos;ll hear the day it opens.
            </p>
          ) : null}
        </div>
      </section>

      {products.length > 0 ? (
        <section className="section--tight" aria-labelledby="shop-products">
          <div className="container">
            <h2 id="shop-products" className="h-md">
              {shopOpen ? "Ready this week" : `Coming ${SHOP_OPENS_LABEL}`}
            </h2>
            <ul className="shop-grid mt-4" role="list">
              {products.map((p) => {
                const grades = gradeLabel(p.grade_min, p.grade_max);
                const series = seriesName(p.series);
                return (
                  <li
                    key={p.id}
                    className="shop-card"
                    style={{ "--series-accent": accentFor(p.series) } as CSSProperties}
                  >
                    <span className="series-chip">{series ?? p.category}</span>
                    <h3>{p.name}</h3>
                    <p className="shop-card-meta">
                      {[grades, p.ml_support ? "ML/ELD frames" : null, p.has_printable ? "Print + digital" : "Digital"]
                        .filter(Boolean)
                        .join(" · ")}
                    </p>
                    {p.description ? <p className="muted">{p.description}</p> : null}
                    <p className="shop-companion">For use alongside your adopted curriculum.</p>
                    <div className="shop-card-foot">
                      <span className="shop-card-price">{formatCents(p.price)}</span>
                      <AddToCartButton product={p} shopOpen={shopOpen} opensLabel={SHOP_OPENS_LABEL} />
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      ) : null}

      <section className="section section--beige" aria-labelledby="shop-series">
        <div className="container">
          <span className="rf-eyebrow">Four series, one plan</span>
          <h2 id="shop-series" className="h-lg mt-3">
            What&apos;s in Rooted Foundations
          </h2>
          <p className="lead mt-3" style={{ maxWidth: "60ch" }}>
            Everything you&apos;re asked to teach, woven into one plan. Your data decides what&apos;s next.
            Launch grades are 4–6, with grades 3, 7 and 8 to follow.
          </p>
          <div className="series-grid">
            {SERIES.map((s) => (
              <article
                key={s.slug}
                className="series-tile"
                style={{ "--series-accent": s.accent } as CSSProperties}
              >
                <span className="series-chip">{s.subject}</span>
                <h3>{s.name}</h3>
                <p className="series-line">{s.line}</p>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="rf-band" aria-labelledby="shop-starter">
        <div className="container rf-band-inner">
          <div>
            <h2 id="shop-starter">Start free with Root &amp; Rise</h2>
            <p className="mt-3">
              Ten trauma-informed openings and closings that slot into any lesson. Use one Monday
              morning, and see how the rest of the collection works before you spend anything.
            </p>
          </div>
          <StarterSignup location="shop" tone="dark" />
        </div>
      </section>

      <section className="section">
        <div className="container container--narrow text-center">
          <h2 className="h-md">Buying for a school?</h2>
          <p className="muted mt-3 mx-auto" style={{ maxWidth: "50ch" }}>
            School licenses, PD and bundles are set up with you directly, so they fit your
            adopted curriculum and your purchasing process.
          </p>
          <div className="btn-row mt-4" style={{ justifyContent: "center" }}>
            <Link href="/districts" className="btn btn-outline">
              For schools
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
