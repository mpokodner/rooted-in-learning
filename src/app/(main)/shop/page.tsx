"use client";

import { useState } from "react";
import Link from "next/link";
import { flags } from "@/config/site";
import { copy } from "@/content/site-copy";
import NewsletterForm from "@/components/NewsletterForm";
import ShopProductGrid from "@/components/ShopProductGrid";
import { shopProducts } from "@/lib/shop";

const categories = [
  { id: "all", label: "All" },
  { id: "Lesson Plans", label: "Lesson Plans" },
  { id: "Assessment Tools", label: "Assessment Tools" },
  { id: "ELD Resources", label: "ELD Resources" },
  { id: "Bundles", label: "Bundles" },
];

const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "name", label: "Name A–Z" },
];

function ShopLaunch() {
  return (
    <section className="section hero" id="launch-list" aria-labelledby="shop-heading">
      <div className="container container--narrow">
        <div className="section-head">
          <span className="eyebrow">{copy.shop.collection}</span>
          <h1 id="shop-heading" className="h-xl mt-3">
            {copy.shop.launchHeading}
          </h1>
          <p className="lead mt-3">{copy.shop.launchBody}</p>
          <div className="mt-4">
            <NewsletterForm
              source="shop-launch"
              buttonText="Join the list"
              sendFreebie={false}
              tag="launch"
              formClassName="footer-form footer-form--light"
              inputClassName=""
              buttonClassName="btn btn-terra"
              trackLocation="shop_launch"
            />
          </div>
          <p className="muted mt-3">{copy.forms.studentNotice}</p>
          <div className="btn-row mt-4">
            <Link href="/blog" className="btn btn-outline">
              Read the blog
            </Link>
            <Link href="/whats-next" className="btn btn-outline">
              Explore the AlignED pilot
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function ShopCatalog() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");

  return (
    <>
      <section
        className="section--tight hero"
        style={{ paddingTop: "clamp(2.5rem, 5vw, 4rem)" }}
        aria-labelledby="shop-heading"
      >
        <div className="container">
          <div className="section-head reveal" style={{ maxWidth: "60ch" }}>
            <span className="eyebrow">Shop · classroom resources</span>
            <h1 id="shop-heading" className="h-xl mt-3">
              Put it to work this week.
            </h1>
            <p className="lead mt-3" style={{ maxWidth: "54ch" }}>
              Field-tested digital resources, built from inside the classroom. We sell
              while we build — so the tools that helped us help you too.
            </p>
          </div>

          <div
            className="shop-filters mt-4 reveal"
            role="tablist"
            aria-label="Product categories"
          >
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`chip${activeCategory === cat.id ? " chip--active" : ""}`}
                onClick={() => setActiveCategory(cat.id)}
                aria-pressed={activeCategory === cat.id}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="shop-toolbar reveal" aria-label="Shop filters and search">
            <div className="shop-search">
              <svg
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                />
              </svg>
              <input
                type="text"
                placeholder="Search resources..."
                aria-label="Search resources"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="shop-sort">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort products"
              >
                {sortOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <svg
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      <section className="section--tight">
        <div className="container">
          {shopProducts.length > 0 ? (
            <ShopProductGrid />
          ) : (
            <div className="card reveal text-center" style={{ padding: "clamp(2rem, 4vw, 3rem)" }}>
              <h2 className="h-md mt-3">Resources are on the way</h2>
              <p className="muted mt-3 mx-auto" style={{ maxWidth: "48ch" }}>
                Grades 3–8 ELA and math resources that work alongside the curriculum you already have.
              </p>
            </div>
          )}
        </div>
      </section>

      <section className="section--beige section--tight">
        <div className="container">
          <div className="grid grid-3 text-center">
            <div className="reveal">
              <div className="stat-num">100+</div>
              <div className="stat-label">Resources created</div>
            </div>
            <div className="reveal">
              <div className="stat-num">30+</div>
              <div className="stat-label">Years in education</div>
            </div>
            <div className="reveal">
              <div className="stat-num">Instant</div>
              <div className="stat-label">Digital download</div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container container--narrow text-center">
          <span className="eyebrow eyebrow--center reveal">Keep growing</span>
          <h2 className="h-lg mt-3 reveal">Want to go deeper?</h2>
          <p className="lead mx-auto mt-3 reveal" style={{ maxWidth: "46ch" }}>
            Free videos, a weekly newsletter, and the story behind everything we build.
          </p>
          <div className="btn-row mt-4 reveal" style={{ justifyContent: "center" }}>
            <Link href="/learn" className="btn btn-primary btn-lg">
              Explore Free Resources
            </Link>
            <Link href="/about" className="btn btn-outline btn-lg">
              Read Our Story
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default function ShopPage() {
  if (!flags.shopOpen) return <ShopLaunch />;
  return <ShopCatalog />;
}
