import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { ArrowRight, Truck, ShieldCheck, Gem } from "lucide-react";
import { loadHomeContent, useImageUrl } from "@/lib/homeContent";
import { safeLink } from "@/lib/marketing";
import { DynamicBanner, HeroBanners } from "@/components/home/HomeMarketing";
import HomeArrivals from "@/components/home/HomeArrivals";

type ShopSearch = { category?: string };
const links: ShopSearch[] = [{"category":"avakizungu"},{"category":"avakirima"},{"category":"avamavi"},{"category":"avasaali"}];
function Img({ value, eager = false, mobile = "", alt = "" }: { value: string; eager?: boolean; mobile?: string; alt?: string }) {
  const url = useImageUrl(value);
  const mobileUrl = useImageUrl(mobile);
  return url ? <picture>{mobileUrl && <source media="(max-width: 767px)" srcSet={mobileUrl} />}<img src={url} alt={alt} loading={eager ? "eager" : "lazy"} /></picture> : null;
}
export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "House of Mulogoli | Wear Your Roots" }, { name: "description", content: "A heritage inherited. An identity celebrated. Discover apparel inspired by Maragoli." }] }),
  loader: async () => ({ content: await loadHomeContent() }), component: Home,
});
function SectionTitle({ eyebrow, children }: { eyebrow: string; children: ReactNode }) {
  return <div className="hom-section-title"><p>{eyebrow}</p><h2>{children}</h2></div>;
}
function Home() {
  const { content: c } = Route.useLoaderData();
  const [slide, setSlide] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  useEffect(() => { const media = window.matchMedia("(prefers-reduced-motion: reduce)"); const update = () => setReduced(media.matches); update(); media.addEventListener("change", update); return () => media.removeEventListener("change", update); }, []);
  const images = c.hero.images.map((image, i) => ({ image, mobile: c.hero.mobile_images[i] || "" })).filter(x => !!x.image);
  useEffect(() => { if (images.length < 2 || paused || reduced) return; const timer = setInterval(() => setSlide(i => (i + 1) % images.length), 6500); return () => clearInterval(timer); }, [images.length, paused, reduced]);
  const current = images[slide % Math.max(1, images.length)];
  const tiles = c.categories.items.map((item, i) => ({ ...item, search: links[i] ?? {} }));
  const features = c.collections.items.map((item, i) => ({ ...item, search: links[i] ?? {} }));
  const sections: Record<string, ReactNode> = {
    tiles: c.storefront.tiles_visible && <section className="hom-categories hom-container"><SectionTitle eyebrow="Designed with purpose">{c.storefront.tiles_heading}</SectionTitle><div className="hom-category-grid">{tiles.map((tile, i) => <Link key={i} to="/shop" search={tile.search} className="hom-category"><div className="hom-category-photo"><Img value={tile.image} alt={`${tile.name} heritage collection`} /></div><div className="hom-category-caption"><h3>{tile.name}</h3><span>Explore Collection <ArrowRight size={15} /></span></div></Link>)}</div></section>,
    arrivals: <HomeArrivals />,
    circles: c.storefront.circles_visible && <section className="hom-quick-links hom-container" aria-label="Quick shopping links">{tiles.map((tile, i) => <Link key={i} to="/shop" search={tile.search}>{tile.name}<ArrowRight size={15} /></Link>)}</section>,
    category_banner: <DynamicBanner placement="category_promotion" />,
    intro: c.storefront.intro_visible && <section className="hom-copy-section hom-container"><h2>{c.adventure.title}</h2><p>{c.adventure.text}</p><a href={safeLink(c.layout.intro_destination)} className="hom-button">{c.storefront.intro_button.trim() || "Explore the collection"}<ArrowRight size={17} /></a></section>,
    features: c.storefront.features_visible && <section className="hom-features hom-container">{features.map((feature, i) => <article key={i}><div className="hom-feature-photo"><Img value={feature.image} /></div><div><h2>{feature.title}</h2><p>{feature.text}</p><Link to="/shop" search={feature.search} className="hom-button">{feature.button || "Explore collection"}<ArrowRight size={17} /></Link></div></article>)}</section>,
    marketing_banners: <><DynamicBanner placement="featured_products_banner" /><DynamicBanner placement="flash_sale_banner" /><DynamicBanner placement="homepage_secondary" /></>,
    benefits: c.storefront.benefits_visible && <section className="hom-benefits"><div className="hom-container">{c.benefits.items.map((benefit, i) => { const Icon = [Truck, ShieldCheck, Gem][i % 3]!; return <div key={i}><Icon size={34} strokeWidth={1.3} /><div><h3>{benefit.title}</h3><p>{benefit.text}</p></div></div>; })}</div></section>,
    custom_orders: <section className="hom-copy-section hom-container"><h2>Your clan, your colour, your home town.</h2><p>We print what you want. Save 5% when you order three or more tees.</p><a href="/custom-orders" className="hom-button">Customize your tee</a></section>,
    gifts: <section className="hom-copy-section hom-container"><h2>For every Mulogoli you love.</h2><p>For mum, dad, brothers and sisters. Save 5% on three or more tees.</p><a href="/custom-orders" className="hom-button">Order gifts</a></section>,
    social: <section className="hom-copy-section hom-container"><h2>Follow the House</h2><p>Discover our latest designs and stories.</p><a className="underline mr-6" href="https://www.instagram.com/houseofmulogoli.ke/">Instagram</a><a className="underline" href="https://www.tiktok.com/@houseofmulogoli">TikTok</a></section>,
    community: c.storefront.community_visible && <section className="hom-heritage"><div className="hom-heritage-photo"><Img value={c.adventure.image} alt="Green rolling hills of Maragoli at sunset" /></div><div className="hom-heritage-copy"><p className="hom-eyebrow">Where it all began</p><h2>{c.storefront.community_title}</h2><p>{c.storefront.community_text}</p><a href={safeLink(c.layout.community_destination)}>{c.storefront.community_button.trim() || "Discover our heritage"}<ArrowRight size={18} /></a></div></section>,
    brand_copy: c.storefront.brand_copy_visible && <section className="hom-copy-section hom-container"><h2>{c.storefront.brand_title}</h2><p>{c.storefront.brand_text}</p>{expanded && <p>{c.storefront.brand_more}</p>}<button aria-expanded={expanded} onClick={() => setExpanded(v => !v)}>{expanded ? "Read less" : "Read more"}</button></section>,
  };
  return <main className="hom-home"><HeroBanners fallback={<section className="hom-hero">
    {current && <Img value={current.image} mobile={current.mobile} eager alt="Two models wearing black and ivory heritage apparel in the Maragoli hills" />}
    <div className="hom-hero-copy"><p className="hom-eyebrow">{c.hero.eyebrow}</p><h1>{c.hero.title}<br />{c.hero.title_accent}</h1><p className="hom-hero-description">{c.hero.description}</p><a href={safeLink(c.layout.hero_destination)} className="hom-button">{c.hero.button.trim() || "Explore the collection"}<ArrowRight size={20} /></a></div>
    {images.length > 1 && <div className="hom-slide-controls"><button type="button" onClick={() => { setPaused(!(paused || reduced)); setReduced(false); }} aria-label={paused || reduced ? "Play slideshow" : "Pause slideshow"}>{paused || reduced ? "Play" : "Pause"}</button>{images.map((_, i) => <button key={i} aria-label={`Campaign ${i + 1}`} aria-pressed={i === slide} onClick={() => setSlide(i)}><span /></button>)}</div>}
  </section>} /><div className="hom-pattern-border" aria-hidden="true" />{[...new Set([...c.layout.section_order, ...Object.keys(sections)])].filter(key => Object.prototype.hasOwnProperty.call(sections, key)).map(key => <div key={key}>{sections[key]}</div>)}</main>;
}
