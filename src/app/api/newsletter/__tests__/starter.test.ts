import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";

const sendEmail = vi.fn().mockResolvedValue({ error: null });
const inserts: Record<string, unknown>[] = [];
const updates: Record<string, unknown>[] = [];
let existingRow: Record<string, unknown> | null = null;

vi.mock("@/lib/resend", () => ({
  getResend: () => ({ emails: { send: sendEmail } }),
  FROM_EMAIL: "Test <test@test.com>",
}));
vi.mock("@/lib/ratelimit", () => ({
  getRatelimit: () => ({ limit: async () => ({ success: true, remaining: 5 }) }),
}));
vi.mock("@/lib/supabase-server", () => ({
  createServerSupabaseClient: () => ({
    from: () => ({
      select: () => ({ eq: () => ({ single: async () => ({ data: existingRow, error: null }) }) }),
      insert: async (row: Record<string, unknown>) => {
        inserts.push(row);
        return { error: null };
      },
      update: (row: Record<string, unknown>) => {
        updates.push(row);
        return { eq: async () => ({ error: null }) };
      },
    }),
  }),
}));

function req(body: unknown) {
  return new NextRequest("http://localhost/api/newsletter", {
    method: "POST",
    body: JSON.stringify(body),
    headers: { "content-type": "application/json" },
  });
}

describe("starter signup", () => {
  beforeEach(() => {
    sendEmail.mockClear();
    inserts.length = 0;
    updates.length = 0;
    existingRow = null;
  });
  afterEach(() => vi.unstubAllEnvs());

  it("holds new signups at step 0 until the starter file exists", async () => {
    vi.stubEnv("STARTER_DOWNLOAD_URL", "");
    const { POST } = await import("../route");
    const res = await POST(req({ email: "T@school.org", source: "starter-home", leadMagnet: "rooted-rhythms-starter" }));
    expect(res.status).toBe(200);
    expect(inserts[0]).toMatchObject({ email: "t@school.org", source: "starter-home", guide_sequence_step: 0, freebie_sent: false });
    expect(sendEmail).toHaveBeenCalledTimes(1);
    expect(sendEmail.mock.calls[0][0].subject).toMatch(/on the list/);
    expect(updates).toEqual([]);
  });

  it("sends the starter and moves to step 1 when the file URL is set", async () => {
    vi.stubEnv("STARTER_DOWNLOAD_URL", "https://example.com/starter.pdf");
    const { POST } = await import("../route");
    await POST(req({ email: "t@school.org", source: "footer", leadMagnet: "rooted-rhythms-starter" }));
    expect(inserts[0]).toMatchObject({ source: "starter-footer" });
    expect(sendEmail.mock.calls[0][0].html).toContain("https://example.com/starter.pdf");
    expect(updates[0]).toEqual({ freebie_sent: true, guide_sequence_step: 1 });
  });

  it("leaves an existing guide subscriber's sequence alone", async () => {
    vi.stubEnv("STARTER_DOWNLOAD_URL", "https://example.com/starter.pdf");
    existingRow = { id: "1", freebie_sent: true, source: "educators-guide" };
    const { POST } = await import("../route");
    await POST(req({ email: "t@school.org", source: "starter-free-page", leadMagnet: "rooted-rhythms-starter" }));
    expect(inserts).toEqual([]);
    expect(updates).toEqual([]);
    expect(sendEmail).toHaveBeenCalledTimes(1);
  });
});
