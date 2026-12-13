import type { Metadata } from "next";
import Link from "next/link";
import ProjectForm from "../ProjectForm";

export const metadata: Metadata = {
  title: "New portfolio project | Admin | The Rooted Learner",
  robots: "noindex, nofollow",
};

export default function NewPortfolioProjectPage() {
  return (
    <div style={{ padding: "20px" }}>
      <Link href="/admin/portfolio" style={{ fontSize: "13px", color: "var(--earth)", textDecoration: "none" }}>&larr; Portfolio</Link>
      <h1 style={{ fontSize: "20px", fontWeight: 700, color: "var(--text-dark)", margin: "8px 0 20px" }}>New project</h1>
      <ProjectForm />
    </div>
  );
}
