import { Link } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import ProductImage from "@/components/ProductImage";
import { supabase } from "@/integrations/supabase/client";
import { useIsMobile } from "@/hooks/use-mobile";
import { isLive, safeLink, type DynamicPlacement } from "@/lib/marketing";
import type { Tables } from "@/integrations/supabase/types";
import ProductCard, { productCardSelect, type CardProduct } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";

type Slide = { id: string; title: string; subtitle: string | null; cta_label: string | null; link_url: string; desktop_image_path: string | null; mobile_image_path: string | null; background_color: string | null; text_color?: string | null };

function Rotator({ slides, interval = 5000, animation = "fade", tall }: { slides: Slide[]; interval?: number; animation?: string; tall?: boolean }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [stopped,setStopped]=useState(false);
  const [reduced,setReduced]=useState(false);
  useEffect(()=>{const media=window.matchMedia("(prefers-reduced-motion: reduce)");const update=()=>setReduced(media.matches);update();media.addEventListener("change",update);return()=>media.removeEventListener("change",update)},[]);
  const Heading=tall?"h1":"h2";
  const mobile = useIsMobile();
  useEffect(() => {
    if (slides.length < 2 || paused || stopped || reduced) return;
    const t = setInterval(() => setI((n) => (n + 1) % slides.length), Math.max(2000, interval));
    return () => clearInterval(t);
  }, [slides.length, interval, paused, stopped, reduced]);
  return (
    <div className={`relative overflow-hidden ${tall ? "min-h-[420px] md:min-h-[520px]" : "min-h-[200px] md:min-h-[260px]"}`} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      {slides.map((s, n) => {
        const on = n === i % slides.length;
        const motion = animation === "slide" ? (on ? "translate-x-0" : n < i ? "-translate-x-full" : "translate-x-full") : animation === "none" ? (on ? "" : "hidden") : on ? "opacity-100" : "opacity-0";
        return (
          <Link key={s.id} to={safeLink(s.link_url)} aria-hidden={!on} tabIndex={on ? 0 : -1}
            className={`absolute inset-0 flex items-center transition-all duration-700 ${motion} ${on ? "z-10" : "pointer-events-none"}`}
            style={{ backgroundColor: s.background_color ?? undefined, color: s.text_color ?? "#ffffff" }}>
            {(s.desktop_image_path || s.mobile_image_path) && <ProductImage bucket="marketing-assets" path={(mobile && s.mobile_image_path) || s.desktop_image_path || s.mobile_image_path} alt="" className="absolute inset-0 h-full bg-transparent" />}
            <div className="absolute inset-0 bg-gradient-to-r from-black/45 to-transparent" />
            <div className="relative mx-auto w-full max-w-7xl px-6">
              <Heading className={`max-w-xl font-serif leading-tight ${tall ? "text-4xl md:text-6xl" : "text-2xl md:text-4xl"}`}>{s.title}</Heading>
              {s.subtitle && <p className="mt-3 max-w-lg text-sm md:text-base">{s.subtitle}</p>}
              {s.cta_label && <span className="mt-5 inline-block rounded-full bg-background px-6 py-2.5 text-sm font-semibold text-foreground">{s.cta_label} →</span>}
            </div>
          </Link>
        );
      })}
      {slides.length > 1 && <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2"><button type="button" className="min-h-11 rounded bg-black/60 px-3 text-sm text-white" aria-label={stopped||reduced?"Play slideshow":"Pause slideshow"} onClick={()=>{setStopped(!(stopped||reduced));setReduced(false)}}>{stopped||reduced?"Play":"Pause"}</button>{slides.map((s, n) => <Button key={s.id} variant="ghost" size="icon" aria-label={`Show slide ${n + 1}`} onClick={() => setI(n)} aria-pressed={n===i%slides.length} className="size-11"><span className={`h-2 rounded-full bg-background transition-all ${n === i ? "w-6" : "w-2 opacity-60"}`} /></Button>)}</div>}
    </div>
  );
}

export function HeroBanners({ fallback }: { fallback: ReactNode }) {
  const [slides, setSlides] = useState<Slide[] | null>(null);
  useEffect(() => {
    if (!supabase) return;
    supabase.from("hero_banners").select("*").eq("is_active", true).order("display_order")
      .then(({ data }) => setSlides((data ?? []).filter((b) => isLive(b))));
  }, []);
  if (!slides?.length) return <>{fallback}</>;
  return <Rotator slides={slides} tall />;
}

export function DynamicBanner({ placement }: { placement: DynamicPlacement }) {
  const [rows, setRows] = useState<Tables<"dynamic_banners">[]>([]);
  const mobile = useIsMobile();
  useEffect(() => {
    if (!supabase) return;
    supabase.from("dynamic_banners").select("*").eq("placement", placement).eq("is_active", true).order("display_order")
      .then(({ data }) => setRows((data ?? []).filter((b) => isLive(b))));
  }, [placement]);
  const shown = rows.filter((r) => r.target_device === "all" || (r.target_device === "mobile") === mobile);
  const first = shown[0];
  if (!first) return null;
  return <section className="mx-auto my-8 max-w-7xl overflow-hidden px-5"><div className="overflow-hidden rounded-2xl"><Rotator slides={shown} interval={first.rotation_interval_ms} animation={first.animation_type} tall={placement === "homepage_full_width"} /></div></section>;
}

export function PromoStrip() {
  const [rows, setRows] = useState<Tables<"promotions">[]>([]);
  useEffect(() => { if (!supabase) return; supabase.from("promotions").select("*").eq("is_active", true).order("display_order").then(({ data }) => setRows(data ?? [])); }, []);
  const [catalog, setCatalog] = useState<CardProduct[]>([]);
  useEffect(() => { if (!supabase) return; void supabase.from("products").select(productCardSelect).eq("status", "active").then(({ data }) => setCatalog(data ?? [])); }, []);
  const brands = rows.filter((r) => r.placement === "featured_brands");
  const products = rows.filter((r) => r.placement === "featured_products");
  if (!rows.length) return null;
  return (
    <section className="mx-auto my-10 max-w-7xl space-y-8 px-5">
      {brands.length > 0 && <div className="grid grid-cols-3 gap-3 md:grid-cols-6">{brands.map((b) => <Link key={b.id} to={safeLink(b.link_url)} className="overflow-hidden rounded-xl border bg-card"><ProductImage bucket="marketing-assets" path={b.image_path} alt={b.title ?? "Brand"} className="aspect-[2/1] min-h-0" /></Link>)}</div>}
      {products.length > 0 && <div className="grid grid-cols-2 gap-5 md:grid-cols-4">{products.map((p) => { const product = catalog.find((x) => x.id === p.product_id); return product ? <ProductCard key={p.id} product={product} /> : null; })}</div>}
    </section>
  );
}

/** Products with a "was" price above their current price. */
export function DealsSection({ title }: { title: string }) {
  const [items, setItems] = useState<CardProduct[]>([]);
  useEffect(() => {
    if (!supabase) return;
    supabase.from("products").select(productCardSelect).eq("status", "active").limit(60)
      .then(({ data }) => setItems((data ?? []).filter((p) => p.product_variants.some((v) => v.active && v.compare_at_price_cents != null && v.compare_at_price_cents > v.price_cents)).slice(0, 8)));
  }, []);
  if (!items.length) return null;
  return (
    <section className="mx-auto my-10 max-w-7xl px-5">
      <div className="mb-5 flex items-end justify-between"><h2 className="font-serif text-3xl text-brand-forest">{title}</h2><Link to="/shop" search={{ sale: true }} className="text-sm underline">View all</Link></div>
      <div className="grid grid-cols-2 gap-5 md:grid-cols-4">{items.map((p) => <ProductCard key={p.id} product={p} />)}</div>
    </section>
  );
}

