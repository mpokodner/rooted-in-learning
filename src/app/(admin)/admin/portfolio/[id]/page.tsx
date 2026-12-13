import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase-server";
import type { PortfolioProject } from "@/lib/portfolio";
import ProjectForm from "../ProjectForm";
import { deleteProject } from "../actions";

export const metadata: Metadata = {
  title: "Edit portfolio project | Admin | The Rooted Learner",
  robots: "noindex, nofollow",
};

export default async function EditPortfolioProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = createServerSupabaseClient();
  const { data } = await supabase.from("portfolio_projects").select("*").eq("id", id).maybeSingle();
  if (!data) notFound();
  const project = data as PortfolioProject;

  return (
    <div style={{ padding: "20px" }}>
      <Link href="/admin/portfolio" style={{ fontSize: "13px", color: "var(--earth)", textDecoration: "none" }}>&larr; Portfolio</Link>
      <h1 style={{ fontSize: "20px", fontWeight: 700, color: "var(--text-dark)", margin: "8px 0 20px" }}>Edit: {project.title}</h1>
      <ProjectForm project={project} />

      <form action={deleteProject} style={{ marginTop: "40px", paddingTop: "16px", borderTop: "1px solid var(--border-beige)", maxWidth: "720px" }}>
        <input type="hidden" name="id" value={project.id} />
        <p style={{ fontSize: "13px", color: "var(--text-muted)", margin: "0 0 8px" }}>
          Deleting removes this project for good. To hide it instead, set it to Draft.
        </p>
        <button type="submit" style={{ padding: "7px 14px", fontSize: "13px", color: "var(--terracotta-dark)", background: "transparent", border: "1px solid var(--terracotta-dark)", borderRadius: "8px", cursor: "pointer" }}>
          Delete project
        </button>
      </form>
    </div>
  );
}
