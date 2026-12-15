import type { Metadata } from "next";
import Link from "next/link";
import { copy } from "@/content/site-copy";
import { PRODUCT_NAME } from "@/config/site";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import NewsletterForm from "@/components/NewsletterForm";

export const metadata: Metadata = {
  title: copy.whatsNext.eyebrow,
  description: copy.whatsNext.lead,
  alternates: { canonical: "/whats-next" },
};

export default function WhatsNextPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: copy.whatsNext.eyebrow, path: "/whats-next" },
        ]}
      />
      <section className="section hero" aria-labelledby="whats-next-title">
        <div className="container container--narrow">
          <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: copy.whatsNext.eyebrow }]} />
          <div className="section-head mt-3">
            <span className="eyebrow">{copy.whatsNext.eyebrow}</span>
            <h1 id="whats-next-title" className="display mt-3">
              {copy.whatsNext.title}
            </h1>
            <p className="lead mt-3">{copy.whatsNext.lead}</p>
            <p className="mt-3">{copy.whatsNext.group}</p>
            <div className="mt-4" id="scholargen-list">
              <NewsletterForm
                source="whats-next"
                buttonText="Get notified"
                sendFreebie={false}
                tag="scholargen"
                formClassName="footer-form footer-form--light"
                inputClassName=""
                buttonClassName="btn btn-terra"
                trackLocation="whats_next"
              />
            </div>
            <p className="muted mt-3">{copy.forms.studentNotice}</p>
            <p className="muted mt-4">{copy.whatsNext.credits}</p>
          </div>
        </div>
      </section>

      <section className="section section--beige" aria-labelledby="aligned-pilot-title">
        <div className="container container--narrow">
          <span className="eyebrow">{PRODUCT_NAME}</span>
          <h2 id="aligned-pilot-title" className="h-lg mt-3">
            {copy.whatsNext.alignedTitle}
          </h2>
          <p className="chip mt-3" role="note">
            {copy.aligned.notice}
          </p>
          <p className="lead mt-3">{copy.aligned.lead}</p>
          <p className="mt-3">{copy.aligned.whatBody}</p>
          <div className="btn-row mt-4">
            <Link
              href="/aligned/pilot"
              className="btn btn-terra btn-lg"
              data-track="pilot_cta_click"
              data-track-location="whats_next"
              data-track-category="aligned"
            >
              Join the pilot interest list
            </Link>
            <Link href="/aligned" className="btn btn-outline btn-lg">
              See what AlignED will do
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
