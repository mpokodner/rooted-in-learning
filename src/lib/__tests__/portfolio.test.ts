import { describe, it, expect, beforeEach, afterEach } from "vitest";
import {
  isCorrectPassword,
  isValidAccessCookie,
  parseProjectForm,
  portfolioAccessToken,
  visibleStatuses,
} from "@/lib/portfolio";

function form(fields: Record<string, string>) {
  const fd = new FormData();
  for (const [k, v] of Object.entries(fields)) fd.set(k, v);
  return fd;
}

describe("portfolio visibility", () => {
  it("shows drafts only to the admin", () => {
    expect(visibleStatuses({ isAdmin: true })).toEqual(["draft", "ready"]);
    expect(visibleStatuses({ isAdmin: false })).toEqual(["ready"]);
  });
});

describe("portfolio password", () => {
  const original = process.env.PORTFOLIO_PASSWORD;
  beforeEach(() => { process.env.PORTFOLIO_PASSWORD = "roots-2027"; });
  afterEach(() => { process.env.PORTFOLIO_PASSWORD = original; });

  it("accepts the right password and rejects others", () => {
    expect(isCorrectPassword("roots-2027")).toBe(true);
    expect(isCorrectPassword("roots-2026")).toBe(false);
    expect(isCorrectPassword("")).toBe(false);
  });

  it("accepts a cookie made from the current password only", () => {
    const token = portfolioAccessToken()!;
    expect(isValidAccessCookie(token)).toBe(true);
    expect(isValidAccessCookie(undefined)).toBe(false);
    expect(isValidAccessCookie("roots-2027")).toBe(false);
    process.env.PORTFOLIO_PASSWORD = "new-password";
    expect(isValidAccessCookie(token)).toBe(false);
  });

  it("locks everyone out when no password is set", () => {
    delete process.env.PORTFOLIO_PASSWORD;
    expect(isCorrectPassword("anything")).toBe(false);
    expect(isValidAccessCookie("anything")).toBe(false);
  });
});

describe("parseProjectForm", () => {
  it("builds a draft with a slug from the title", () => {
    const result = parseProjectForm(form({ title: "Word Roots Lab: Grade 4", tags: "Grade 4, L.4.4b, " }));
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.value.slug).toBe("word-roots-lab-grade-4");
    expect(result.value.status).toBe("draft");
    expect(result.value.tags).toEqual(["Grade 4", "L.4.4b"]);
  });

  it("keeps tool projects in draft until ownership is cleared", () => {
    const blocked = parseProjectForm(form({ title: "AlignED", category: "tool", status: "ready" }));
    expect(blocked.ok).toBe(false);
    const allowed = parseProjectForm(form({ title: "AlignED", category: "tool", status: "ready", ownership_cleared: "on" }));
    expect(allowed.ok).toBe(true);
  });

  it("rejects non-http links", () => {
    const result = parseProjectForm(form({ title: "X", link_url: "javascript:alert(1)" }));
    expect(result.ok).toBe(false);
  });
});
