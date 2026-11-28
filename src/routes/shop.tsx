import { createFileRoute, Link } from "@tanstack/react-router";
import { productCardSelect } from "@/components/ProductCard";
import CatalogGrid from "@/components/CatalogGrid";
import { supabase } from "@/integrations/supabase/client";

type Search = { age?: string | undefined; category?: string | undefined; sale?: boolean | undefined };

export const Route = createFileRoute("/shop")({
  validateSearch: (s: Record<string, unknown>): Search => ({
    age: typeof s["age"] === "string" ? s["age"] : undefined,
    category: typeof s["category"] === "string" ? s["category"] : undefined,
    sale: s["sale"] === true || s["sale"] === "true" ? true : undefined,
  }),
  loaderDeps: ({ search }) => search,
  loader: async ({ deps }) => {
    if (!supabase) return { products: [], error: false, parent: undefined, subcategories: [], current: deps.category, title: "Explore the collection", unavailable: true };
    let q = supabase
      .from("products")
      .select(`${productCardSelect},categories(name,slug)`)
      .eq("status", "active")
      .order("created_at", { ascending: false })
      .limit(1000);
    const [{ data, error }, { data: cats }] = await Promise.all([q, supabase.from("categories").select("id,name,slug,parent_id").order("name")]);
    const all = cats ?? [];
    const current = all.find((c) => c.slug === deps.category);
    const parent = current?.parent_id ? all.find((c) => c.id === current.parent_id) : current;
    const subcategories = parent ? all.filter((c) => c.parent_id === parent.id) : [];
    const allowed = new Set<string>();
    const visit = (id: string) => { const node = all.find(c=>c.id===id); if(!node||allowed.has(node.slug))return; allowed.add(node.slug); all.filter(c=>c.parent_id===id).forEach(c=>visit(c.id)); }; if(current)visit(current.id);
    const products = (data || [])
      .filter((p) => !deps.category || (p.categories?.slug != null && allowed.has(p.categories.slug)))
      .filter((p) => !deps.sale || p.product_variants.some((v) => v.active && v.compare_at_price_cents != null && v.compare_at_price_cents > v.price_cents));
    return { products, error: !!error, parent, subcategories, current: deps.category, unavailable: false, title: current?.name ?? (deps.sale ? "Sale" : "Explore the collection") };
  },
  head: ({match}) => ({
    links:[{rel:"canonical",href:"/shop"+(match.search.category?`?category=${encodeURIComponent(match.search.category)}`:match.search.age?`?age=${encodeURIComponent(match.search.age)}`:match.search.sale?"?sale=true":"")}],
    meta: [
      { title: "Shop heritage tees | House of Mulogoli" },
      { name: "description", content: "Find your house and personalize your heritage tee." },
      { property: "og:title", content: "Shop heritage tees | House of Mulogoli" },
      { property: "og:description", content: "Find your house and personalize your heritage tee." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Shop,
});

function Shop() {
 const {products,error,parent,subcategories,current,title,unavailable}=Route.useLoaderData();
 return <main className="mx-auto max-w-[1440px] px-4 py-6 text-[#304737] md:px-8">
 <nav className="mb-4 text-xs"><Link to="/">Home</Link> / {title}</nav>
 <section className="mb-8 bg-[#fff8ef] px-6 py-10 text-center md:py-14"><h1 className="text-3xl font-bold md:text-4xl">{title}</h1><p className="mt-3 text-sm">Find your house. Wear your name.</p></section>
 {parent&&subcategories.length>0&&<nav aria-label="Subclans" className="mb-8 flex flex-wrap gap-2"><Link to="/shop" search={{category:parent.slug}} className="rounded-full border px-4 py-2 text-sm">All {parent.name}</Link>{subcategories.map(c=><Link key={c.id} to="/shop" search={{category:c.slug}} className={"rounded-full border px-4 py-2 text-sm "+(current===c.slug?"bg-[#304737] text-white":"")}>{c.name}</Link>)}</nav>}
 {current&&subcategories.length===0&&<p className="mb-4 text-sm">Choose your subclan through custom orders if it is not listed.</p>}<nav className="mb-6 flex flex-wrap gap-3" aria-label="Houses"><Link to="/shop" search={{category:"avakizungu"}} className="border px-4 py-2">Avakizungu</Link><Link to="/shop" search={{category:"avakirima"}} className="border px-4 py-2">Avakirima</Link><Link to="/shop" search={{category:"avamavi"}} className="border px-4 py-2">Avamavi</Link><Link to="/shop" search={{category:"avasaali"}} className="border px-4 py-2">Avasaali</Link></nav><a href={"/custom-orders"+(current&&["avakizungu","avakirima","avamavi","avasaali"].includes(current)?"?house="+encodeURIComponent(["Avakizungu","Avakirima","Avamavi","Avasaali"].find(h=>h.toLowerCase()===current)??""):"")} className="mb-6 block underline">Order a made-to-order heritage tee — KES 1,500</a><CatalogGrid key={title} products={products} error={error} unavailable={unavailable}/>
 </main>;
}

