import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shop Rooted Foundations lessons for grades 3–8",
  description:
    "Supplemental grades 3–8 ELA and math lessons that work alongside your adopted curriculum: Word Roots Lab, Data Roots, Root & Rise and Rooted Readers. Digital downloads.",
  alternates: {
    canonical: "/shop",
  },
  openGraph: {
    title: "Shop Rooted Foundations — The Rooted Learner",
    description:
      "Lessons that fit beside the curriculum you already teach. Grades 3–8 ELA and math, with a next step from your students' answers.",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return children;
}
