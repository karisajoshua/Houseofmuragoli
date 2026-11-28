import { useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (!supabase) { setReady(true); return; }
    const { data } = supabase.auth.onAuthStateChange((_e, s) => {
      setUser(s?.user ?? null);
      setReady(true);
    });
    supabase.auth.getSession().then(({ data: d }) => {
      setUser(d.session?.user ?? null);
      setReady(true);
    });
    return () => data.subscription.unsubscribe();
  }, []);
  return { user, ready };
}

/** UI gate only — database policies enforce admin access. */
export function useIsAdmin() {
  const { user, ready } = useAuth();
  const [state, setState] = useState<"loading" | "denied" | "allowed">("loading");
  useEffect(() => {
    if (!ready) return;
    if (!user || !supabase) return setState("denied");
    supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", user.id)
      .eq("role", "admin")
      .maybeSingle()
      .then(({ data }) => setState(data ? "allowed" : "denied"));
  }, [user, ready]);
  return state;
}
