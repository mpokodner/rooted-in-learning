"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { PORTFOLIO_CATEGORIES, type PortfolioProject } from "@/lib/portfolio";
import { saveProject, type ProjectFormState } from "./actions";

const label: React.CSSProperties = { display: "block", fontSize: "13px", fontWeight: 600, color: "var(--text-dark)", marginBottom: "4px" };
const hint: React.CSSProperties = { fontSize: "12px", color: "var(--text-muted)", margin: "4px 0 0" };
const input: React.CSSProperties = {
  width: "100%", padding: "8px 10px", fontSize: "14px", borderRadius: "8px",
  border: "1px solid var(--border-greige)", background: "#fff", color: "var(--text-dark)",
};
const field: React.CSSProperties = { marginBottom: "16px" };

export default function ProjectForm({ project }: { project?: PortfolioProject }) {
  const [state, formAction, pending] = useActionState<ProjectFormState, FormData>(saveProject, {});
  const [category, setCategory] = useState<string>(project?.category ?? "curriculum");
  const [status, setStatus] = useState<string>(project?.status ?? "draft");
  const [cleared, setCleared] = useState<boolean>(project?.ownership_cleared ?? false);

  const toolBlocked = category === "tool" && status === "ready" && !cleared;

  return (
    <form action={formAction} style={{ maxWidth: "720px" }}>
      {project && <input type="hidden" name="id" value={project.id} />}

      <div style={{ background: "var(--beige-bg)", border: "1px solid var(--border-beige)", borderRadius: "8px", padding: "10px 12px", fontSize: "13px", color: "var(--text-dark)", marginBottom: "20px" }}>
        Reminder: no student names, work, or photos in portfolio entries, and no copied source material (see DECISIONS guardrails).
      </div>

      <div style={field}>
        <label htmlFor="title" style={label}>Title</label>
        <input id="title" name="title" required defaultValue={project?.title} style={input} />
      </div>

      <div style={field}>
        <label htmlFor="slug" style={label}>Short name for the web address (optional)</label>
        <input id="slug" name="slug" defaultValue={project?.slug} placeholder="made from the title if blank" style={input} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
        <div style={field}>
          <label htmlFor="category" style={label}>Category</label>
          <select id="category" name="category" value={category} onChange={(e) => setCategory(e.target.value)} style={input}>
            {PORTFOLIO_CATEGORIES.map((c) => (
              <option key={c.value} value={c.value}>{c.label}</option>
            ))}
          </select>
        </div>
        <div style={field}>
          <label htmlFor="period" style={label}>When</label>
          <input id="period" name="period" defaultValue={project?.period} placeholder="e.g. 2026 or Fall 2026" style={input} />
        </div>
      </div>

      <div style={field}>
        <label htmlFor="role" style={label}>Your role</label>
        <input id="role" name="role" defaultValue={project?.role} placeholder="e.g. Author and designer" style={input} />
      </div>

      <div style={field}>
        <label htmlFor="summary" style={label}>Summary</label>
        <textarea id="summary" name="summary" rows={2} defaultValue={project?.summary} style={input} />
        <p style={hint}>One or two sentences shown on the card.</p>
      </div>

      <div style={field}>
        <label htmlFor="details" style={label}>Details (optional)</label>
        <textarea id="details" name="details" rows={6} defaultValue={project?.details} style={input} />
        <p style={hint}>Leave a blank line between paragraphs.</p>
      </div>

      <div style={field}>
        <label htmlFor="tags" style={label}>Topics (optional)</label>
        <input id="tags" name="tags" defaultValue={project?.tags.join(", ")} placeholder="e.g. Grade 4, L.4.4b, Word Roots Lab" style={input} />
        <p style={hint}>Separate with commas.</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "12px" }}>
        <div style={field}>
          <label htmlFor="link_url" style={label}>Link (optional)</label>
          <input id="link_url" name="link_url" type="url" defaultValue={project?.link_url ?? ""} placeholder="https://" style={input} />
        </div>
        <div style={field}>
          <label htmlFor="link_label" style={label}>Link text</label>
          <input id="link_label" name="link_label" defaultValue={project?.link_label ?? ""} placeholder="View project" style={input} />
        </div>
      </div>

      <div style={field}>
        <label htmlFor="sort_order" style={label}>Order</label>
        <input id="sort_order" name="sort_order" type="number" defaultValue={project?.sort_order ?? 0} style={{ ...input, width: "120px" }} />
        <p style={hint}>Lower numbers show first.</p>
      </div>

      <fieldset style={{ border: "1px solid var(--border-beige)", borderRadius: "8px", padding: "12px 14px", marginBottom: "16px" }}>
        <legend style={{ ...label, padding: "0 4px" }}>Who can see it</legend>
        <label style={{ display: "flex", gap: "8px", fontSize: "14px", marginBottom: "8px" }}>
          <input type="radio" name="status" value="draft" checked={status === "draft"} onChange={() => setStatus("draft")} />
          <span><strong>Draft</strong>: only you, when signed in</span>
        </label>
        <label style={{ display: "flex", gap: "8px", fontSize: "14px" }}>
          <input type="radio" name="status" value="ready" checked={status === "ready"} onChange={() => setStatus("ready")} />
          <span><strong>Ready</strong>: anyone who can open /portfolio</span>
        </label>
      </fieldset>

      {category === "tool" && (
        <div style={field}>
          <label style={{ display: "flex", gap: "8px", fontSize: "14px" }}>
            <input type="checkbox" name="ownership_cleared" checked={cleared} onChange={(e) => setCleared(e.target.checked)} />
            <span>Ownership agreement is signed for this tool</span>
          </label>
          <p style={hint}>Tool projects (AlignED, ScholarGen, and others) stay in Draft until this is ticked.</p>
        </div>
      )}
      {category !== "tool" && cleared && <input type="hidden" name="ownership_cleared" value="on" />}

      {(state.error || toolBlocked) && (
        <p role="alert" style={{ fontSize: "13px", color: "var(--terracotta-dark)", margin: "0 0 12px" }}>
          {state.error ?? "Tool projects stay in Draft until the ownership agreement is signed."}
        </p>
      )}

      <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
        <button
          type="submit"
          disabled={pending || toolBlocked}
          style={{ padding: "9px 18px", fontSize: "14px", fontWeight: 600, color: "#fff", background: "var(--earth)", border: "none", borderRadius: "8px", cursor: "pointer", opacity: pending || toolBlocked ? 0.6 : 1 }}
        >
          {pending ? "Saving…" : "Save project"}
        </button>
        <Link href="/admin/portfolio" style={{ fontSize: "13px", color: "var(--text-muted)" }}>Cancel</Link>
      </div>
    </form>
  );
}
