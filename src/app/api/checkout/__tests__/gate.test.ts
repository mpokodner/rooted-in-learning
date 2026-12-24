import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";

const mockCreateSession = vi.fn().mockResolvedValue({ id: "cs_test", url: "https://checkout.stripe.com/x" });
const productsRows = [
  { id: "p1", stripe_price_id: "price_1", active: true },
  { id: "p2", stripe_price_id: "price_2", active: true },
];

vi.mock("@/lib/stripe", () => ({
  createCheckoutSession: (...args: unknown[]) => mockCreateSession(...args),
}));

vi.mock("@/lib/supabase-server", () => ({
  createClient: async () => null,
  createServerSupabaseClient: () => ({
    from: () => ({
      select: () => ({
        in: async (_col: string, ids: string[]) => ({
          data: productsRows.filter((p) => ids.includes(p.id)),
          error: null,
        }),
      }),
    }),
  }),
}));

function req(body: unknown) {
  return new NextRequest("http://localhost/api/checkout", {
    method: "POST",
    body: JSON.stringify(body),
    headers: { "content-type": "application/json" },
  });
}

describe("POST /api/checkout launch gate", () => {
  beforeEach(() => {
    mockCreateSession.mockClear();
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllEnvs();
  });

  it("refuses checkout before January 26, 2027 even with the flag on", async () => {
    vi.stubEnv("NEXT_PUBLIC_COMMERCE_ENABLED", "true");
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2027-01-26T04:00:00Z"));
    const { POST } = await import("../route");
    const res = await POST(req({ items: [{ product_id: "p1" }] }));
    expect(res.status).toBe(503);
    expect(mockCreateSession).not.toHaveBeenCalled();
  });

  it("dedupes items and charges one license each after launch", async () => {
    vi.stubEnv("NEXT_PUBLIC_COMMERCE_ENABLED", "true");
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2027-01-26T06:00:00Z"));
    const { POST } = await import("../route");
    const res = await POST(
      req({ items: [{ product_id: "p1", quantity: 4 }, { product_id: "p1" }, { product_id: "p2", quantity: 2 }] })
    );
    expect(res.status).toBe(200);
    const args = mockCreateSession.mock.calls[0][0] as { lineItems: unknown };
    expect(args.lineItems).toEqual([
      { priceId: "price_1", quantity: 1 },
      { priceId: "price_2", quantity: 1 },
    ]);
  });

  it("rejects malformed product ids", async () => {
    vi.stubEnv("NEXT_PUBLIC_COMMERCE_ENABLED", "true");
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2027-01-26T06:00:00Z"));
    const { POST } = await import("../route");
    const res = await POST(req({ items: [{ product_id: 42 }] }));
    expect(res.status).toBe(400);
  });
});
