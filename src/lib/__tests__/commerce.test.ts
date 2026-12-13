import { afterEach, describe, expect, it, vi } from "vitest";
import { hasLaunched, isShopOpen, SHOP_OPENS_AT } from "../commerce";

describe("shop launch gate", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("opens at midnight Eastern on January 10, 2027", () => {
    expect(SHOP_OPENS_AT.toISOString()).toBe("2027-01-10T05:00:00.000Z");
  });

  it("stays closed before launch even with the flag on", () => {
    vi.stubEnv("NEXT_PUBLIC_COMMERCE_ENABLED", "true");
    expect(isShopOpen(new Date("2027-01-10T04:59:59Z"))).toBe(false);
    expect(isShopOpen(new Date("2026-12-13T12:00:00Z"))).toBe(false);
  });

  it("stays closed after launch while the flag is off", () => {
    vi.stubEnv("NEXT_PUBLIC_COMMERCE_ENABLED", "false");
    expect(hasLaunched(new Date("2027-01-11T00:00:00Z"))).toBe(true);
    expect(isShopOpen(new Date("2027-01-11T00:00:00Z"))).toBe(false);
  });

  it("opens once the date has passed and the flag is on", () => {
    vi.stubEnv("NEXT_PUBLIC_COMMERCE_ENABLED", "true");
    expect(isShopOpen(new Date("2027-01-10T05:00:00Z"))).toBe(true);
  });
});
