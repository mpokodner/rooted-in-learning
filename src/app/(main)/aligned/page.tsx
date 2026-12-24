import type { Metadata } from "next";
import Link from "next/link";
import "../home.css";
import { copy } from "@/content/site-copy";
import { PRODUCT_NAME } from "@/config/site";
import AlignedSamplePanel from "@/components/aligned/AlignedSamplePanel";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";

const gaps = [
  { code: "RL.5.1", value: "82%", label: "Quote accurately from a text", tone: "ok" },
  { code: "RL.5.2", value: "64%", label: "Determine a theme", tone: "mid" },
  { code: "RI.5.3", value: "51%", label: "Explain relationships between ideas", tone: "mid" },
  { code: "RI.5.8", value: "38%", label: "Reasons and evidence", tone: "low" },
];

export const metadata: Metadata = {
  title: `${PRODUCT_NAME} — grouping from what students can do`,
  description: copy.aligned.lead,
  alternates: { canonical: "/aligned" },
};

export default function AlignedPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: PRODUCT_NAME, path: "/aligned" },
        ]}
      />
      <section className="home-hero" aria-labelledby="aligned-title">
        <div className="container">
          <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: PRODUCT_NAME }]} />
          <div className="home-hero-copy">
            <p className="home-eyebrow">Teacher-facing grouping for grades 3–8 ELA</p>
            <h1 id="aligned-title">
              See where every student stands, <em>standard by standard.</em>
            </h1>
            <p className="lead">{copy.aligned.lead}</p>
            <p className="mt-3">{copy.aligned.whatBody}</p>
            <p className="mt-3">{copy.aligned.notBody}</p>
            <div className="btn-row">
              <Link href="/aligned/pilot" className="btn btn-terra btn-lg">
                Join the pilot interest list
              </Link>
            </div>
          </div>
        </div>
        <div className="container home-hero-panel">
          <AlignedSamplePanel />
        </div>
      </section>

      <section className="home-gaps" aria-labelledby="aligned-gaps-title">
        <div className="container">
          <div className="home-gaps-card">
            <div className="home-gaps-head">
              <p className="home-eyebrow">Proof of concept · {PRODUCT_NAME}</p>
              <h2 id="aligned-gaps-title">See the gaps your current reports hide.</h2>
            </div>
            <div className="home-gaps-grid">
              {gaps.map((item) => (
                <article key={item.code} className={`home-gap-tile home-gap-tile--${item.tone}`}>
                  <p className="home-gap-code">{item.code}</p>
                  <p className="home-gap-value">{item.value}</p>
                  <p className="home-gap-label">{item.label}</p>
                </article>
              ))}
            </div>
            <p className="home-gaps-note">
              RI.5.8 is below 50% across all three classes. Suggested next step: reteach with evidence sentence frames.
              <span>Sample data</span>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
