import fs from "fs";
import path from "path";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import "./home.css";
import { client } from "@/sanity/lib/client";
import { blogPostsQuery } from "@/sanity/lib/queries";
import type { BlogPostCard } from "@/sanity/lib/types";
import BlogCard from "@/components/blog/BlogCard";
import NewsletterForm from "@/components/NewsletterForm";
import ShopProductGrid from "@/components/ShopProductGrid";
import { copy } from "@/content/site-copy";
import { flags } from "@/config/site";
import { seriesTiles, shopProducts } from "@/lib/shop";

const headshotExists = fs.existsSync(path.join(process.cwd(), "public", "headshot.jpg"));
const shopIsOpen = flags.shopOpen && shopProducts.length > 0;

export const metadata: Metadata = {
  title: copy.home.heroTitle,
  description: copy.home.heroLead,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "The Rooted Learner",
    title: copy.home.heroTitle,
    description: copy.home.heroLead,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "The Rooted Learner",
      },
    ],
  },
};

export const revalidate = 60;

function LaunchForm({ source, buttonText }: { source: string; buttonText: string }) {
  return (
    <NewsletterForm
      source={source}
      buttonText={buttonText}
      sendFreebie={false}
      tag="launch"
      formClassName="footer-form footer-form--light"
      inputClassName=""
      buttonClassName="btn btn-terra"
      trackLocation={source}
    />
  );
}

export default async function Home() {
  let latestPosts: BlogPostCard[] = [];
  try {
    const allPosts = await client.fetch<BlogPostCard[]>(blogPostsQuery);
    latestPosts = allPosts.slice(0, 3);
  } catch (error) {
    console.error("Home", { error });
  }

  return (
    <>
      <section className="home-hero" aria-labelledby="home-hero-title">
        <div className="container home-hero-split">
          <div className="home-hero-copy">
            <p className="home-eyebrow">{copy.home.eyebrow}</p>
            <h1 id="home-hero-title">{copy.home.heroTitle}</h1>
            <p className="lead">{copy.home.heroLead}</p>
            <div className="btn-row">
              <Link href="/shop" className="btn btn-terra btn-lg" data-track="cta_shop">
                See what&apos;s new
              </Link>
              <Link href="/whats-next" className="home-link-arrow">
                Explore what&apos;s next
              </Link>
            </div>
          </div>
          <div className="home-hero-visual">
            <Image
              src="/images/teachers-hero.png"
              alt="The Rooted Learner tree-ring mark"
              width={720}
              height={900}
              priority
            />
          </div>
        </div>
      </section>

      {shopIsOpen ? (
        <section className="section" aria-labelledby="new-this-week-title">
          <div className="container">
            <h2 id="new-this-week-title">New this week</h2>
            <div className="mt-4">
              <ShopProductGrid limit={4} />
            </div>
          </div>
        </section>
      ) : (
        <section className="section home-launch" id="notify" aria-labelledby="launch-title">
          <div className="container container--narrow">
            <h2 id="launch-title">{copy.home.launchTitle}</h2>
            <p className="lead mt-3">{copy.home.launchBody}</p>
            <div className="mt-4">
              <LaunchForm source="home-launch" buttonText="Get notified" />
            </div>
            <p className="muted mt-3">{copy.forms.studentNotice}</p>
          </div>
        </section>
      )}

      <section className="section" aria-labelledby="home-problem-title">
        <div className="container container--narrow">
          <h2 id="home-problem-title" className="sr-only">
            The work on your plate
          </h2>
          <p className="lead">{copy.home.pain}</p>
          <p className="mt-3">{copy.home.pivot}</p>
        </div>
      </section>

      <section className="section section--beige" aria-labelledby="framework-title">
        <div className="container">
          <h2 id="framework-title">{copy.home.frameworkTitle}</h2>
          <div className="home-framework-grid mt-4">
            {copy.framework.map((item) => (
              <article key={item.title} className="card home-framework-card">
                <h3>{item.title}</h3>
                <p>{item.line}</p>
              </article>
            ))}
          </div>
          <p className="mt-4">
            <Link href="/blog/the-rooted-learning-framework" className="home-link-arrow">
              {copy.home.frameworkLink}
            </Link>
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="collection-title">
        <div className="container">
          <h2 id="collection-title">The collection</h2>
          {shopIsOpen ? (
            <div className="mt-4">
              <ShopProductGrid />
            </div>
          ) : (
            <div className="home-series-grid mt-4">
              {seriesTiles.map((series) => (
                <article key={series.name} className={`home-series home-series--${series.tone}`}>
                  <p className="chip-tag">Coming Jan 26</p>
                  <h3>{series.name}</h3>
                  <p>{series.line}</p>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="section section--beige" aria-labelledby="michelle-title">
        <div className="container home-michelle">
          {headshotExists ? (
            <Image
              src="/headshot.jpg"
              alt="Michelle Pokodner, founder of The Rooted Learner"
              width={440}
              height={550}
            />
          ) : null}
          <div>
            <h2 id="michelle-title">{copy.home.michelleTitle}</h2>
            <ul className="home-michelle-lines">
              {copy.home.michelleLines.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            <Link href="/about" className="home-link-arrow">
              About Michelle
            </Link>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="whats-next-preview-title">
        <div className="container container--narrow">
          <h2 id="whats-next-preview-title">{copy.home.nextTitle}</h2>
          <p className="mt-3">{copy.home.nextBody}</p>
          <p className="mt-4">
            <Link href="/whats-next" className="home-link-arrow">
              See what&apos;s next
            </Link>
          </p>
        </div>
      </section>

      {latestPosts.length > 0 && (
        <section className="home-blog section" aria-labelledby="home-blog-title">
          <div className="container">
            <div className="home-blog-header">
              <span className="home-eyebrow">From the field</span>
              <h2 id="home-blog-title">From the blog</h2>
            </div>
            <div className="home-blog-grid">
              {latestPosts.map((post) => (
                <BlogCard key={post._id} post={post} hrefPrefix="/blog" />
              ))}
            </div>
            <div className="home-blog-more">
              <Link href="/blog" className="home-link-arrow">
                View all posts
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14" />
                  <path d="m13 6 6 6-6 6" />
                </svg>
              </Link>
            </div>
          </div>
        </section>
      )}

      <section className="section home-final" aria-labelledby="final-signup-title">
        <div className="container container--narrow">
          <h2 id="final-signup-title">{copy.home.finalTitle}</h2>
          <div className="mt-4">
            <LaunchForm source="home-final" buttonText="Get notified" />
          </div>
          <p className="muted mt-3">{copy.forms.studentNotice}</p>
        </div>
      </section>
    </>
  );
}
