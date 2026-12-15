import type { Metadata } from "next";
import { flags } from "@/config/site";
import { copy } from "@/content/site-copy";

const shopDescription = flags.shopOpen
  ? "WIDA-aligned ELD overlays, formative assessment kits, AI prompt libraries, and Science of Reading intervention guides. Designed at the district level, usable at the classroom level."
  : copy.shop.launchBody;

export const metadata: Metadata = {
  title: flags.shopOpen ? "Shop" : copy.shop.launchHeading,
  description: shopDescription,
  keywords: flags.shopOpen
    ? [
        "ELD resources",
        "WIDA-aligned curriculum",
        "multilingual learner resources",
        "formative assessment kits",
        "Science of Reading",
        "AI prompt library educators",
        "curriculum tools K-12",
      ]
    : [
        "Rooted Foundations",
        "grades 3-8 ELA",
        "grades 3-8 math",
        "teacher resources",
        "launch list",
      ],
  alternates: {
    canonical: "/shop",
  },
  openGraph: {
    title: flags.shopOpen ? "Shop — The Rooted Learner" : `${copy.shop.launchHeading} — The Rooted Learner`,
    description: shopDescription,
    url: "/shop",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export default function TeacherShopLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
