import type { Metadata } from "next";
import StarterSignup from "@/components/shop/StarterSignup";

export const metadata: Metadata = {
  title: "The Rooted Collective — a membership for grades 3–8 teachers",
  description:
    "The Rooted Collective is coming in 2027: the full Rooted Foundations library, weekly teacher-reviewed passage sets with next-steps guides, and a monthly live session.",
  alternates: { canonical: "/collective" },
};

const perks = [
  "The full Rooted Foundations library for your grade band",
  "A weekly passage set, AI-assisted and teacher-reviewed, with a next-steps guide",
  "A monthly live session with teachers doing the same work",
  "Paid, credited reviewer spots for teachers who want to help shape the library",
];

export default function CollectivePage() {
  return (
    <>
      <section className="rf-hero" aria-labelledby="collective-heading">
        <div className="container">
          <span className="rf-eyebrow">Coming spring 2027</span>
          <h1 id="collective-heading" className="mt-3">
            The Rooted <em>Collective</em>
          </h1>
          <p className="lead">
            Teachers taking back the narrative: we design, review and share our own work as
            professionals. The Collective is where that happens, alongside the curriculum your
            school already chose.
          </p>
          <ul className="tick-list mt-4" style={{ maxWidth: "60ch" }}>
            {perks.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="rf-band" aria-labelledby="collective-join">
        <div className="container rf-band-inner">
          <div>
            <h2 id="collective-join">Hear first when it opens</h2>
            <p className="mt-3">
              Start with the free Root &amp; Rise starter. Everyone on that list hears about the
              Collective before anyone else.
            </p>
          </div>
          <StarterSignup location="collective" tone="dark" />
        </div>
      </section>
    </>
  );
}
