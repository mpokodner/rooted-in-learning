import Link from "next/link";
import type { CSSProperties } from "react";
import type { Metadata } from "next";
import "./home.css";
import { client } from "@/sanity/lib/client";
import { blogPostsQuery } from "@/sanity/lib/queries";
import type { BlogPostCard } from "@/sanity/lib/types";
import BlogCard from "@/components/blog/BlogCard";
import StarterSignup from "@/components/shop/StarterSignup";
import { copy } from "@/content/site-copy";
import { SERIES } from "@/lib/shop";
import { isShopOpen, SHOP_OPENS_LABEL } from "@/lib/commerce";

const TITLE = "Rooted Foundations — grades 3–8 lessons that work alongside your curriculum";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: copy.home.heroLead,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "The Rooted Learner",
    title: TITLE,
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

const steps = [
  {
    title: "Start from your unit",
    body: "Every lesson names the Common Core standard and the kind of unit it supports, so you know where it fits before you open it.",
  },
  {
    title: "Add one layer, not a new lesson",
    body: "Ten to twenty minutes, or one weekly lesson. Morphology, data, SEL and language supports, woven into what you already teach.",
  },
  {
    title: "Reach every learner at grade level",
    body: "Three tiers and sentence frames for multilingual learners. Same text, same target, a different way in.",
  },
  {
    title: "Let their answers decide what's next",
    body: "Each lesson ends with a next-steps guide built from the mistakes students actually make.",
  },
];

export default async function Home() {
  let latestPosts: BlogPostCard[] = [];
  try {
    const allPosts = await client.fetch<BlogPostCard[]>(blogPostsQuery);
    latestPosts = allPosts.slice(0, 3);
  } catch (error) {
    console.error("Home", { error });
  }
  const shopOpen = isShopOpen();

  return (
    <>
      <section className="rf-hero" aria-labelledby="home-hero-title">
        <div className="container">
          <span className="rf-eyebrow">Rooted Foundations · grades 3–8 ELA and math</span>
          <h1 id="home-hero-title" className="mt-3">
            Everything you&apos;re asked to teach, <em>woven into one plan.</em>
          </h1>
          <p className="lead">{copy.home.heroLead}</p>
          <div className="btn-row">
            <Link href="/free" className="btn btn-terra btn-lg" data-track="starter_cta_click" data-track-location="home_hero">
              Get the free starter
            </Link>
            <Link href="/shop" className="btn btn-outline btn-lg" data-track="shop_cta_click" data-track-location="home_hero">
              {shopOpen ? "Visit the shop" : "See what's coming"}
            </Link>
          </div>
          {!shopOpen ? (
            <p className="rf-launch-note">The shop opens {SHOP_OPENS_LABEL}.</p>
          ) : null}
        </div>
      </section>

      <section id="how-it-works" className="section section--paper" aria-labelledby="how-title">
        <div className="container">
          <span className="rf-eyebrow">How it works</span>
          <h2 id="how-title" className="h-lg mt-3" style={{ maxWidth: "24ch" }}>
            {copy.home.howTitle}
          </h2>
          <p className="lead mt-3" style={{ maxWidth: "60ch" }}>
            {copy.home.problemBody}
          </p>
          <div className="rf-steps">
            {steps.map((s) => (
              <div key={s.title} className="rf-step">
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--beige" aria-labelledby="series-title">
        <div className="container">
          <span className="rf-eyebrow">The collection</span>
          <h2 id="series-title" className="h-lg mt-3">
            Four series. One way of teaching.
          </h2>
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
          <div className="btn-row mt-4">
            <Link href="/shop" className="btn btn-primary">
              Browse the shop
            </Link>
          </div>
        </div>
      </section>

      <section className="rf-band" aria-labelledby="home-starter">
        <div className="container rf-band-inner">
          <div>
            <h2 id="home-starter">Try it Monday, free</h2>
            <p className="mt-3">
              The Root &amp; Rise starter gives you ten trauma-informed openings and closings that
              slot into any lesson. It&apos;s the fastest way to see how Rooted Foundations works.
            </p>
          </div>
          <StarterSignup location="home" tone="dark" />
        </div>
      </section>

      <section className="section" aria-labelledby="home-paths">
        <div className="container">
          <h2 id="home-paths" className="sr-only">
            More from The Rooted Learner
          </h2>
          <div className="grid grid-2">
            <article className="card">
              <span className="rf-eyebrow">Coming spring 2027</span>
              <h3 className="h-md mt-3">The Rooted Collective</h3>
              <p className="muted mt-3">
                A membership for teachers who want the full library, weekly teacher-reviewed
                passage sets and a monthly live session. We design, review and share our own work.
              </p>
              <Link href="/collective" className="link-arrow mt-3">
                Learn about the Collective
              </Link>
            </article>
            <article className="card">
              <span className="rf-eyebrow">For schools</span>
              <h3 className="h-md mt-3">Support your HQIM, don&apos;t replace it</h3>
              <p className="muted mt-3">
                School licenses, PD and an implementation audit that help teachers use your adopted
                curriculum more faithfully.
              </p>
              <Link href="/districts" className="link-arrow mt-3">
                For schools
              </Link>
            </article>
          </div>
        </div>
      </section>

      {latestPosts.length > 0 && (
        <section className="home-blog section section--beige">
          <div className="container">
            <div className="home-blog-header">
              <span className="home-eyebrow">From the field</span>
              <h2>Latest from the blog</h2>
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

      <section className="home-founder" aria-labelledby="home-founder-title">
        <div className="container home-founder-inner">
          <div>
            <h2 id="home-founder-title">Made by a teacher who&apos;s been in your seat.</h2>
            <p>Michelle Pokodner · Curriculum Specialist and Founder, The Rooted Learner</p>
          </div>
          <Link href="/about" className="btn btn-lg home-founder-cta">
            Read my story
          </Link>
        </div>
      </section>
      <div className="home-founder-buffer" aria-hidden="true" />
    </>
  );
}
