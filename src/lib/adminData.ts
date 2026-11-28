import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";

export async function allRows<T extends keyof Database["public"]["Tables"]>(table: T): Promise<Database["public"]["Tables"][T]["Row"][]> {
  if (!supabase) throw new Error('Store database is not connected.');
  const rows: Database["public"]["Tables"][T]["Row"][] = [];
  for (let offset = 0; ; offset += 500) {
    const { data, error } = await supabase.from(table).select("*").order("id").range(offset, offset + 499);
    if (error) throw new Error(error.message);
    const batch = data as unknown as Database["public"]["Tables"][T]["Row"][];
    rows.push(...batch);
    if (batch.length < 500) return rows;
  }
}