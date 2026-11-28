import { describe, expect, it, vi } from "vitest";
import { createStoreClient } from "@/integrations/supabase/client";

describe("independent store connection", () => {
  it("does not create a connection with missing or invalid public settings", () => {
    expect(createStoreClient()).toBeNull();
    expect(createStoreClient("https://store.supabase.co")).toBeNull();
    expect(createStoreClient(undefined, "sb_publishable_test")).toBeNull();
    expect(createStoreClient("not-a-url", "sb_publishable_test")).toBeNull();
    expect(createStoreClient("file:///tmp/store", "sb_publishable_test")).toBeNull();
    expect(createStoreClient("https://store.supabase.co", "sb_secret_test")).toBeNull();
  });

  it("creates a real SDK client from explicit public settings without a network request", async () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    const client = createStoreClient("https://store-test.supabase.co", "sb_publishable_test");
    expect(client).not.toBeNull();
    expect(client?.from("products")).toBeDefined();
    expect(fetchSpy).not.toHaveBeenCalled();
    await client?.auth.stopAutoRefresh();
    fetchSpy.mockRestore();
  });
});
