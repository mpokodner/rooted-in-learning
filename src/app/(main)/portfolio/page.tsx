import type { Metadata } from "next";
import Link from "next/link";
import { categoryLabel, isPortfolioPublic, type PortfolioProject } from "@/lib/portfolio";
import { getPortfolioViewer, getVisibleProjects } from "@/lib/portfolio-server";
import UnlockForm from "./UnlockForm";
import "./portfolio.css";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const isPublic = isPortfolioPublic();
  return {
    title: "Portfolio | Michelle Pokodner",
    description: "Curriculum, teacher products, and tools by Michelle Pokodner, Curriculum Specialist and Founder of The Rooted Learner.",
    robots: isPublic ? undefined : { index: false, follow: false, nocache: true },
    alternates: isPublic ? { canonical: "/portfolio" } : undefined,
  };
}

function Paragraphs({ text }: { text: string }) {
  return (
    <>
      {text
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean)
        .map((p, i) => (
          <p key={i} className="pf2-card-details">{p}</p>
        ))}
    </>
  );
}

function ProjectCard({ project, isAdmin }: { project: PortfolioProject; isAdmin: boolean }) {
  const isDraft = project.status === "draft";
  return (
    <article className={`pf2-card${isDraft ? " pf2-card--draft" : ""}`} aria-labelledby={`pf2-${project.slug}`}>
      <div className="pf2-card-meta">
        <span className="pf2-chip">{categoryLabel(project.category)}</span>
        {project.period && <span className="pf2-card-period">{project.period}</span>}
        {isDraft && <span className="pf2-chip pf2-chip--draft">Draft · only you can see this</span>}
      </div>
      <h2 id={`pf2-${project.slug}`} className="pf2-card-title">{project.title}</h2>
      {project.role && <p className="pf2-card-role">{project.role}</p>}
      {project.summary && <p className="pf2-card-summary">{project.summary}</p>}
      {project.details && <Paragraphs text={project.details} />}
      {project.tags.length > 0 && (
        <ul className="pf2-tags" aria-label="Topics">
          {project.tags.map((tag) => (
            <li key={tag} className="pf2-tag">{tag}</li>
          ))}
        </ul>
      )}
      <div className="pf2-card-footer">
        {project.link_url && (
          <a href={project.link_url} className="pf2-card-link" target="_blank" rel="noopener noreferrer">
            {project.link_label || "View project"}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        )}
        {isAdmin && (
          <Link href={`/admin/portfolio/${project.id}`} className="pf2-card-edit">
            Edit
          </Link>
        )}
      </div>
    </article>
  );
}

export default async function PortfolioPage() {
  const viewer = await getPortfolioViewer();
  const projects = await getVisibleProjects(viewer);

  return (
    <div className="pf2-page">
      <section className="pf2-hero">
        <div className="pf2-container">
          <p className="pf2-hero-label">Portfolio</p>
          <h1 className="pf2-hero-title">Michelle Pokodner</h1>
          <p className="pf2-hero-role">Curriculum Specialist and Founder, The Rooted Learner</p>
          <p className="pf2-hero-desc">
            A working record of what I&rsquo;m building: curriculum, teacher products, and the tools behind them.
            I add projects here as they come together.
          </p>
        </div>
      </section>

      <section className="pf2-body">
        <div className="pf2-container">
          {!viewer.canView ? (
            <div className="pf2-locked">
              <h2 className="pf2-locked-title">This portfolio is private for now</h2>
              <p className="pf2-locked-text">
                If Michelle shared a password with you, enter it below.
              </p>
              <UnlockForm />
            </div>
          ) : (
            <>
              {viewer.isAdmin && (
                <div className="pf2-admin-bar" role="note">
                  <span>
                    You&rsquo;re signed in, so you see drafts too.
                    {!isPortfolioPublic() && " This page is hidden from search engines and needs a password for everyone else."}
                  </span>
                  <Link href="/admin/portfolio" className="pf2-admin-link">Manage projects</Link>
                </div>
              )}
              {projects.length === 0 ? (
                <p className="pf2-empty">
                  {viewer.isAdmin
                    ? "No projects yet. Add your first one from Manage projects."
                    : "Projects are on the way. Check back soon."}
                </p>
              ) : (
                <div className="pf2-grid">
                  {projects.map((project) => (
                    <ProjectCard key={project.id} project={project} isAdmin={viewer.isAdmin} />
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
}
