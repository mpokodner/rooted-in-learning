import type { Metadata } from "next";
import Link from "next/link";
import { createServerSupabaseClient } from "@/lib/supabase-server";
import { categoryLabel, isPortfolioPublic, type PortfolioProject } from "@/lib/portfolio";
import { setProjectStatus } from "./actions";

export const metadata: Metadata = {
  title: "Portfolio | Admin | The Rooted Learner",
  robots: "noindex, nofollow",
};

export const dynamic = "force-dynamic";

async function getProjects(): Promise<{ projects: PortfolioProject[]; error: string | null }> {
  const supabase = createServerSupabaseClient();
  const { data, error } = await supabase
    .from("portfolio_projects")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });
  return { projects: (data ?? []) as PortfolioProject[], error: error?.message ?? null };
}

const th: React.CSSProperties = { textAlign: "left", padding: "10px 14px", fontWeight: 500, color: "var(--text-muted)", fontSize: "12px" };
const td: React.CSSProperties = { padding: "10px 14px", color: "var(--text-dark)", verticalAlign: "middle" };

export default async function AdminPortfolioPage() {
  const { projects, error } = await getProjects();
  const ready = projects.filter((p) => p.status === "ready").length;
  const passwordSet = Boolean(process.env.PORTFOLIO_PASSWORD);

  return (
    <div style={{ padding: "20px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px", gap: "12px", flexWrap: "wrap" }}>
        <div>
          <h1 style={{ fontSize: "20px", fontWeight: 700, color: "var(--text-dark)", marginBottom: "4px" }}>Portfolio</h1>
          <p style={{ fontSize: "13px", color: "var(--text-muted)", margin: 0 }}>
            {projects.length} projects · {ready} ready · {projects.length - ready} draft
          </p>
        </div>
        <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
          <Link href="/portfolio" style={{ fontSize: "13px", color: "var(--earth)" }}>View page</Link>
          <Link href="/admin/portfolio/new" style={{ padding: "8px 14px", fontSize: "13px", fontWeight: 600, color: "#fff", background: "var(--earth)", borderRadius: "8px", textDecoration: "none" }}>
            + New project
          </Link>
        </div>
      </div>

      <div style={{ background: "var(--beige-bg)", border: "1px solid var(--border-beige)", borderRadius: "8px", padding: "10px 12px", fontSize: "13px", color: "var(--text-dark)", marginBottom: "16px" }}>
        {isPortfolioPublic()
          ? "The page is public. Ready projects are visible to everyone; drafts are visible only to you."
          : passwordSet
            ? "The page is private and hidden from search engines. People you give the portfolio password to see Ready projects. Drafts are only for you."
            : "The page is private. No visitor password is set yet (PORTFOLIO_PASSWORD), so only you can see it."}
      </div>

      {error && (
        <p role="alert" style={{ fontSize: "13px", color: "var(--terracotta-dark)" }}>
          Couldn&rsquo;t load projects. Has migration 014_portfolio_projects.sql been run in Supabase?
        </p>
      )}

      <div style={{ background: "#fff", borderRadius: "12px", border: "1px solid var(--border-beige)", overflow: "hidden" }}>
        {projects.length === 0 ? (
          <p style={{ padding: "20px", fontSize: "13px", color: "var(--text-muted)", margin: 0 }}>
            No projects yet. Add one with + New project. It starts as a draft.
          </p>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", fontSize: "13px", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ borderBottom: "1px solid var(--border-beige)", background: "var(--beige-bg)" }}>
                  <th style={th}>Title</th>
                  <th style={th}>Category</th>
                  <th style={th}>Order</th>
                  <th style={th}>Status</th>
                  <th style={th}><span className="sr-only">Actions</span></th>
                </tr>
              </thead>
              <tbody>
                {projects.map((p) => {
                  const toolLocked = p.category === "tool" && !p.ownership_cleared;
                  return (
                    <tr key={p.id} style={{ borderBottom: "1px solid var(--border-beige)" }}>
                      <td style={{ ...td, fontWeight: 500 }}>
                        <Link href={`/admin/portfolio/${p.id}`} style={{ color: "var(--text-dark)" }}>{p.title}</Link>
                      </td>
                      <td style={{ ...td, color: "var(--text-muted)" }}>{categoryLabel(p.category)}</td>
                      <td style={{ ...td, color: "var(--text-muted)" }}>{p.sort_order}</td>
                      <td style={td}>
                        <span style={{
                          fontSize: "11px", fontWeight: 600, padding: "2px 8px", borderRadius: "99px",
                          background: p.status === "ready" ? "#dcfce7" : "#f3f4f6",
                          color: p.status === "ready" ? "#166534" : "#374151",
                        }}>
                          {p.status === "ready" ? "Ready" : "Draft"}
                        </span>
                      </td>
                      <td style={{ ...td, textAlign: "right", whiteSpace: "nowrap" }}>
                        {p.status === "draft" && toolLocked ? (
                          <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>Waiting on ownership agreement</span>
                        ) : (
                          <form action={setProjectStatus} style={{ display: "inline" }}>
                            <input type="hidden" name="id" value={p.id} />
                            <input type="hidden" name="status" value={p.status === "ready" ? "draft" : "ready"} />
                            <button type="submit" style={{ fontSize: "12px", padding: "4px 10px", borderRadius: "6px", border: "1px solid var(--border-greige)", background: "#fff", color: "var(--earth)", cursor: "pointer" }}>
                              {p.status === "ready" ? "Move to draft" : "Mark ready"}
                            </button>
                          </form>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
