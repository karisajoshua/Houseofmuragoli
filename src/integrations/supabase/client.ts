import { createClient } from "@supabase/supabase-js";
import type { Database } from "./types";

/** Only this store's public connection settings belong in the frontend. */
export function createStoreClient(url?: string, publicKey?: string) {
  if (!url || !publicKey) return null;
  try {
    const parsed = new URL(url);
    if (!/^https?:$/.test(parsed.protocol) || publicKey.startsWith("sb_secret_")) return null;
  } catch {
    return null;
  }
  return createClient<Database>(url, publicKey, {
    auth: {
      storageKey: "house-of-mulagoli-auth",
      persistSession: typeof window !== "undefined",
      autoRefreshToken: typeof window !== "undefined",
    },
  });
}

const serverEnv = typeof process === "undefined" ? undefined : process.env;
export const supabase = createStoreClient(
  import.meta.env["VITE_SUPABASE_URL"] || serverEnv?.["SUPABASE_URL"],
  import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"] || import.meta.env["VITE_SUPABASE_ANON_KEY"] || serverEnv?.["SUPABASE_PUBLISHABLE_KEY"],
);
