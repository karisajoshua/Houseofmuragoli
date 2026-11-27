import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import hero1 from "@/assets/kids_hero_1.jpg.asset.json";
import hero2 from "@/assets/kids_hero_2.jpg.asset.json";
import hero3 from "@/assets/kids_hero_3.jpg.asset.json";

const u = (id: string, w = 320) => `https://images.unsplash.com/${id}?w=${w}&q=85`;

/** Default homepage text and pictures; admins override any field from the dashboard. */
export const HOME_DEFAULTS = {
  help: {
 about:{title:"About Leo's",sections:[{heading:"Little styles. Big adventures.",text:"Leo's brings together clothing and footwear for babies, toddlers, children and teens. Explore our collection for everyday outfits and special occasions."}]},
 contact:{title:"Contact us",sections:[{heading:"Order enquiries",text:"Sign in to view your orders and order details. A public customer service email and contact form have not yet been published."}]},
 faq:{title:"Frequently asked questions",sections:[{heading:"How do I choose a size?",text:"Select a colour and an available size on the product page. Available sizes vary by product."},{heading:"How do I track my order?",text:"Sign in and visit My orders to see your order information."},{heading:"How do I pay?",text:"Online payment is not currently available. Payment is arranged after order placement."}]},
 delivery:{title:"Delivery & returns",sections:[{heading:"Delivery options",text:"Standard and express delivery options are shown at checkout. Shipping costs and applicable taxes are calculated using your destination and order details."},{heading:"Returns",text:"The full returns policy has not yet been published. Confirm applicable return arrangements before ordering."}]},
 size:{title:"Size guide",sections:[{heading:"Choosing the right size",text:"Check the available sizes on each product page. Measure your child's height, chest and waist for clothing, and foot length for footwear. Sizing can vary by brand and style."},{heading:"Product-specific measurements",text:"Verified measurement charts have not yet been published. Do not assume that age labels correspond to exact measurements."}]},
 privacy:{title:"Privacy policy",sections:[{heading:"Policy pending publication",text:"The complete privacy policy is awaiting merchant approval. Account and delivery details are used in the existing order workflow. This page is not a complete privacy notice."}]},
 terms:{title:"Terms & conditions",sections:[{heading:"Terms pending publication",text:"The complete store terms are awaiting merchant approval. Review your order details, delivery costs and payment arrangements before placing an order."}]}
},
  footer: { heading:"Little styles. Big adventures.", description:"Explore clothing and footwear for babies, children and teens.", button:"Explore the collection", instagram:"", facebook:"", tiktok:"", pinterest:"" },
  layout: { section_order: ["tiles","circles","category_banner","intro","features","marketing_banners","benefits","community","brand_copy"], hero_destination:"/shop", intro_destination:"/shop", community_destination:"/shop" },
  storefront: { announcement: "Little styles. Big adventures.", announcement_visible: true, tiles_visible: true, circles_visible: true, intro_visible: true, features_visible: true, benefits_visible: true, community_visible: true, brand_copy_visible: true, tiles_heading: "Discover our collections", intro_button: "Shop favourites", community_title: "Little moments, big adventures", community_text: "Discover styles for everyday family moments.", community_button: "Explore Leo’s", brand_title: "Children’s clothing and footwear", brand_text: "Explore Leo’s collection of clothing and footwear for little ones and growing kids.", brand_more: "Browse everyday outfits, baby essentials and shoes to find styles for your family’s next adventure." },
  hero: {
    eyebrow: "NEW SEASON COLLECTION", title: "Little Styles.", title_accent: "Big Adventures.",
    description: "Premium clothing and footwear for children ages 0–14. Designed for everyday moments and life’s biggest adventures.",
    button: "Shop New Arrivals", mobile_images: ["","",""], images: [hero1.url, hero2.url, hero3.url],
    perks: [
      { title: "Fast Shipping", text: "Canada & USA" },
      { title: "Secure Payments", text: "Powered by Stripe*" },
      { title: "Easy Returns", text: "Hassle-free*" },
    ],
  },
  categories: { items: [
    { name: "Baby", detail: "0 – 2 Years", image: u("photo-1515488042361-ee00e0ddd4e4") },
    { name: "Girls", detail: "2 – 14 Years", image: u("photo-1503919005314-30d93d07d823") },
    { name: "Boys", detail: "2 – 14 Years", image: u("photo-1503454537195-1dcabb73ffb9") },
    { name: "Footwear", detail: "All Ages", image: u("photo-1542291026-7eec264c27ff") },
    { name: "New Arrivals", detail: "Latest Styles", image: u("photo-1483985988355-763728e1935b") },
    { name: "Sale", detail: "Great Deals", image: "" },
  ] },
  promos: { items: [
    { kicker: "Everyday favourites", title: "Kids' Clothing", text: "Everyday styles they'll love", button: "Shop Clothing →", image: "" },
    { kicker: "Step into fun", title: "Kids' Shoes", text: "Stylish, durable and comfortable", button: "Shop Shoes →", image: "" },
    { kicker: "Just landed", title: "New Arrivals", text: "Fresh styles for every season", button: "Shop New Arrivals →", image: "" },
  ] },
  ages: { heading: "Shop by Age", items: [
    { name: "Baby", age: "0–2 Years", image: u("photo-1515488042361-ee00e0ddd4e4") },
    { name: "Toddlers", age: "2–4 Years", image: u("photo-1503454537195-1dcabb73ffb9") },
    { name: "Kids", age: "5–9 Years", image: u("photo-1503919005314-30d93d07d823") },
    { name: "Pre-Teens", age: "10–12 Years", image: u("photo-1503454537195-1dcabb73ffb9") },
    { name: "Teens", age: "13–14 Years", image: u("photo-1503919005314-30d93d07d823") },
  ] },
  collections: { items: [
    { title: "Girls Collection", text: "Pretty styles for bold personalities.", button: "Shop Girls →", image: u("photo-1503919005314-30d93d07d823", 1000) },
    { title: "Boys Collection", text: "Everyday comfort for every adventure.", button: "Shop Boys →", image: u("photo-1503454537195-1dcabb73ffb9", 1000) },
  ] },
  featured: { heading: "Featured Products", empty_title: "Our first collection is coming soon", empty_text: "Beautiful everyday styles for little adventures." },
  adventure: { title: "Made for Every Adventure", text: "Quality, comfort and style for every season.", button: "Explore the Collection →", image: u("photo-1471286174890-9c112ffca5b4", 1600) },
  benefits: { items: [
    { title: "Premium Quality", text: "Carefully selected materials" },
    { title: "Across Canada & USA", text: "Reliable delivery options" },
    { title: "Secure Checkout", text: "Coming soon" },
    { title: "A Happier Childhood", text: "Through great style" },
  ] },
};
export type HomeContent = typeof HOME_DEFAULTS;
export type HomeKey = keyof HomeContent;
export const HOME_LABELS: Record<HomeKey, string> = {
  layout: "Homepage layout and links", help: "Customer support and policies", footer: "Footer and social links", storefront: "Storefront settings", hero: "Hero (top slideshow)", categories: "Category circles", promos: "Promo cards", ages: "Shop by age",
  collections: "Girls / Boys collections", featured: "Featured products", adventure: "Adventure strip", benefits: "Benefits row",
};

/** Deep-merge saved overrides onto defaults, keeping default array lengths/shape when saved data is partial. */
export function mergeContent<T>(def: T, saved: unknown): T {
  if (saved === undefined || saved === null) return def;
  if (Array.isArray(def)) {
    if (!Array.isArray(saved)) return def;
    if (typeof def[0] !== "object") return saved.filter((s) => typeof s === "string") as T;
    return def.map((d, i) => mergeContent(d, saved[i])) as T;
  }
  if (typeof def === "object") {
    if (typeof saved !== "object") return def;
    const out: Record<string, unknown> = {};
    for (const k of Object.keys(def as object)) out[k] = mergeContent((def as Record<string, unknown>)[k], (saved as Record<string, unknown>)[k]);
    return out as T;
  }
  return typeof saved === typeof def ? (saved as T) : def;
}

export async function loadHomeContent(options?:{strict?:boolean}): Promise<HomeContent> {
  const { data,error } = await supabase.from("home_content").select("key,data");
  if(options?.strict&&error)throw new Error("Could not load saved content. Please retry before editing.");
  const out = { ...HOME_DEFAULTS } as Record<string, unknown>;
  for (const row of data ?? []) if (row.key in HOME_DEFAULTS) out[row.key] = mergeContent(HOME_DEFAULTS[row.key as HomeKey], row.data);
  return out as HomeContent;
}

/** Uploaded pictures are stored privately as "home/..." and shown through short-lived links. */
export function useImageUrl(value: string) {
  const isPath = value.startsWith("home/");
  const [url, setUrl] = useState(isPath ? "" : value);
  useEffect(() => {
    if (!isPath) { setUrl(value); return; }
    let live = true;
    supabase.storage.from("marketing-assets").createSignedUrl(value, 3600).then(({ data }) => live && setUrl(data?.signedUrl ?? ""));
    return () => { live = false; };
  }, [value, isPath]);
  return url;
}

