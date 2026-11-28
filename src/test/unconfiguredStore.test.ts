import { describe, expect, it, vi } from "vitest";
vi.mock("@/integrations/supabase/client", () => ({ supabase: null }));
import { HOME_DEFAULTS, loadHomeContent } from "@/lib/homeContent";

describe("storefront before backend configuration", () => {
  it("serves the real default homepage without a backend request", async () => {
    expect(await loadHomeContent()).toEqual(HOME_DEFAULTS);
  });
  it("does not let a strict content editor mistake defaults for saved data", async () => {
    await expect(loadHomeContent({ strict: true })).rejects.toThrow("not connected");
  });
});
