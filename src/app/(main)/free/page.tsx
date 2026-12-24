import type { Metadata } from "next";
import Link from "next/link";
import StarterSignup from "@/components/shop/StarterSignup";

export const metadata: Metadata = {
  title: "Free Rooted Rhythms starter: 10 trauma-informed openings and closings",
  description:
    "Ten predictable, trauma-informed openings and closings for grades 3–8 that slot into any lesson. Free by email from The Rooted Learner.",
  alternates: { canonical: "/free" },
};

const inside = [
  "Ten openings and closings, each five minutes or less",
  "Built on predictable structure, choice and no forced sharing",
  "Slides you can project and a PDF for your plan book",
  "Works with whatever curriculum your school already uses",
];

export default function FreeStarterPage() {
  return (
    <>
      <section className="rf-hero" aria-labelledby="free-heading">
        <div className="container rf-band-inner" style={{ alignItems: "start" }}>
          <div>
            <span className="rf-eyebrow">Free · Rooted Rhythms starter</span>
            <h1 id="free-heading" className="mt-3">
              A calmer start and a <em>clear</em> finish, in five minutes.
            </h1>
            <p className="lead">
              You already have the lesson. This gives you a predictable way into it and a way to
              close it that tells you who&apos;s ready for what&apos;s next. Grades 3–8, any subject.
            </p>
          </div>
          <div className="card" style={{ padding: "1.5rem" }}>
            <h2 className="h-md">Get the starter by email</h2>
            <ul className="tick-list mt-3">
              {inside.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            <div className="mt-4">
              <StarterSignup location="free-page" />
            </div>
          </div>
        </div>
      </section>

      <section className="section section--beige">
        <div className="container container--narrow">
          <h2 className="h-md">What happens after you sign up</h2>
          <p className="mt-3">
            The starter arrives right away. Over the next two weeks I&apos;ll send three short notes:
            how to use one opening this Monday, how a closing tells you what to teach next, and a
            look at the rest of Rooted Foundations. That&apos;s it. Unsubscribe from any email.
          </p>
          <p className="mt-3">
            <Link href="/shop">See what&apos;s in the shop</Link>
          </p>
        </div>
      </section>
    </>
  );
}
