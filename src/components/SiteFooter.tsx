"use client";

import Link from "next/link";
import Image from "next/image";
import { flags, footerNav, links, nav } from "@/config/site";
import StarterSignup from "@/components/shop/StarterSignup";
import { copy } from "@/content/site-copy";
import CookieSettings from "@/components/ui/CookieSettings";

export default function SiteFooter() {
  return (
    <footer className="site-footer" role="contentinfo">
      <div className="footer-cta">
        <div className="container footer-cta-inner">
          <div>
            <h2>Start free with Root &amp; Rise</h2>
            <p>Ten trauma-informed openings and closings for grades 3–8, by email.</p>
          </div>
          <StarterSignup location="footer" tone="dark" buttonText="Get the free starter" />
        </div>
      </div>

      <div className="footer-main">
        <div className="container footer-grid">
          <div className="footer-brand">
            <Link href="/" className="brand">
              <span className="brand-mark">
                <Image src="/logo.png" alt="" width={32} height={32} aria-hidden="true" />
              </span>
              <span className="brand-text">
                <span className="brand-name" style={{ color: "#fff" }}>
                  The Rooted Learner
                </span>
              </span>
            </Link>
            <p className="footer-desc">{copy.footer.blurb}</p>
          </div>

          <div className="footer-col">
            <h4>Explore</h4>
            <ul>
              {nav.primary.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
              <li>
                <Link href={nav.cta.href}>{nav.cta.label}</Link>
              </li>
              {flags.hallpassPublic ? (
                <li>
                  <Link href="/for-districts/hallpass">HallPass</Link>
                </li>
              ) : null}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Connect</h4>
            <ul>
              {footerNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
              <li>
                <Link href="/collective">Become a reviewer</Link>
              </li>
              {links.linkedin ? (
                <li>
                  <a href={links.linkedin} rel="noopener noreferrer" target="_blank" data-track="linkedin_click" data-track-location="footer" data-track-category="linkedin">
                    LinkedIn
                  </a>
                </li>
              ) : null}
              {links.youtube ? (
                <li>
                  <a href={links.youtube} rel="noopener noreferrer" target="_blank" data-track="youtube_outbound_click" data-track-location="footer" data-track-category="youtube">
                    YouTube
                  </a>
                </li>
              ) : null}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Legal</h4>
            <ul>
              <li>
                <Link href="/privacy">Privacy</Link>
              </li>
              <li>
                <Link href="/terms">Terms</Link>
              </li>
              <li>
                <Link href="/ai-ethics">AI use</Link>
              </li>
              <li>
                <Link href="/trust">Data &amp; trust</Link>
              </li>
              <li>
                <Link href="/accessibility">Accessibility</Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <p suppressHydrationWarning>
            &copy; {new Date().getFullYear()} The Rooted Learner LLC
          </p>
          <div className="footer-legal">
            <CookieSettings />
            <span>Rooted Foundations</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
