import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { productCardSelect } from "@/components/ProductCard";
import CatalogGrid from "@/components/CatalogGrid";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/search")({
  validateSearch: (s: Record<string, unknown>): { q?: string | undefined } => ({
    q: typeof s["q"] === "string" ? s["q"] : undefined,
  }),
  loaderDeps: ({ search }) => ({ q: search.q ?? "" }),
  loader: async ({ deps }) => {
    const term = deps.q.trim().slice(0, 80);
    const safe = term.replace(/[%,()]/g, " ").trim();
    if (!safe) return { term, results: [], error: false, unavailable: !supabase };
    if (!supabase) return { term, results: [], error: false, unavailable: true };
    const { data, error } = await supabase
      .from("products")
      .select(productCardSelect)
      .eq("status", "active")
      .ilike("name", "%" + safe + "%")
      .order("created_at",{ascending:false})
      .limit(1000);
    return { term, results: data || [], error: !!error, unavailable: false };
  },
  head: () => ({
    meta: [
      { title: "Search | House of Mulogoli" },
      {name:"robots",content:"noindex,follow"},
      { name: "description", content: "Search House of Mulogoli children's clothing and footwear." },
      { property: "og:title", content: "Search | House of Mulogoli" },
      { property: "og:description", content: "Search House of Mulogoli children's clothing and footwear." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SearchPage,
});

function SearchPage() {
  const { term, results, error, unavailable } = Route.useLoaderData();
  const navigate = useNavigate();
  const [q, setQ] = useState(term);
  useEffect(()=>setQ(term),[term]);
  return (
    <main className="mx-auto max-w-6xl px-5 py-14">
      <h1 className="mb-6 font-serif text-4xl text-brand-forest">Search House of Mulogoli</h1>
      <form className="mb-10 flex gap-3" onSubmit={(e) => { e.preventDefault(); navigate({ to: "/search", search: { q } }); }}>
        <input value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search products" placeholder="Search clothes, shoes…" className="min-w-0 flex-1 rounded-xl border bg-background p-4" />
        <button className="rounded-full bg-primary px-6 text-primary-foreground">Search</button>
      </form>
      <CatalogGrid key={term} products={results} error={error} unavailable={unavailable}/>
    </main>
  );
}

