import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

const u = (id: string, w = 320) => `https://images.unsplash.com/${id}?w=${w}&q=85`;

/** Default homepage text and pictures; admins override any field from the dashboard. */
export const HOME_DEFAULTS = {
  help: {
 about:{title:"About House of Mulogoli",sections:[{heading:"Find your house. Wear your name.",text:"Heritage apparel celebrating Maragoli identity."}]},
 contact:{title:"Contact us",sections:[{heading:"Order enquiries",text:"WhatsApp 0708 104 701 or email houseofmulogoli@gmail.com."}]},
 faq:{title:"Frequently asked questions",sections:[{heading:"How much is a tee?",text:"KES 1,500 for standard colours. Save 5% on three or more tees."},{heading:"Can I personalize a tee?",text:"Yes. Request your subclan, home town and preferred colour."},{heading:"How do I pay?",text:"Arrange M-Pesa payment through WhatsApp."},{heading:"How long does printing take?",text:"Confirm turnaround with us before ordering."}]},
 delivery:{title:"Delivery & returns",sections:[{heading:"Delivery options",text:"Nairobi rider or pickup; countrywide courier or matatu parcel. Confirm availability, prices and timelines before paying."},{heading:"Returns",text:"Final exchange and returns terms await merchant approval."}]},
 size:{title:"Size guide",sections:[{heading:"Choosing the right size",text:"Measure a well-fitting tee across the chest and from shoulder to hem. Contact us to confirm supplier measurements."},{heading:"Measurement chart",text:"Verified chest and length measurements are pending."}]},
 privacy:{title:"Privacy policy",sections:[{heading:"Policy pending publication",text:"The complete privacy policy is awaiting merchant approval. Account and delivery details are used in the existing order workflow. This page is not a complete privacy notice."}]},
 terms:{title:"Terms & conditions",sections:[{heading:"Terms pending publication",text:"The complete store terms are awaiting merchant approval. Review your order details, delivery costs and payment arrangements before placing an order."}]}
},
  footer: { heading:"Become Part of the House.", description:"Discover our heritage, collections and the stories behind them.", button:"Get in touch", instagram:"", facebook:"", tiktok:"https://www.tiktok.com/@houseofmulogoli", pinterest:"" },
  layout: { section_order: ["tiles","arrivals","category_banner","community","benefits","intro","circles","features","marketing_banners","brand_copy"], hero_destination:"/shop", intro_destination:"/shop", community_destination:"/our-roots" },
  storefront: { announcement: "5% OFF THREE OR MORE TEES", announcement_visible: true, tiles_visible: true, circles_visible: false, intro_visible: false, features_visible: false, benefits_visible: true, community_visible: true, brand_copy_visible: false, tiles_heading: "Find Your House", intro_button: "Shop favourites", community_title: "We Are Our Roots.", community_text: "From the hills of Maragoli to every corner of the world. House of Mulogoli is a celebration of who we are, where we come from and the legacy we carry forward.", community_button: "Discover our heritage", brand_title: "Premium heritage tees", brand_text: "Celebrate your clan with personalized heritage tees.", brand_more: "Choose your house, colour and home town." },
  hero: {
    eyebrow: "THE HERITAGE COLLECTION", title: "Wear your clan.", title_accent: "Carry your name.",
    description: "A heritage inherited. An identity celebrated. Apparel for the Maragoli, by the Maragoli.",
    button: "Explore the collection", mobile_images: ["","",""], images: ["/images/hero/heritage-hero.webp"],
    perks: [
      { title: "Fast Shipping", text: "Confirm delivery on WhatsApp" },
      { title: "Secure Payments", text: "Arrange M-Pesa on WhatsApp" },
      { title: "Easy Returns", text: "Confirm exchange terms" },
    ],
  },
  categories: { items: [{"name":"Avakizungu","detail":"Explore Collection","image":"/images/hero/heritage-hero.webp"},{"name":"Avakirima","detail":"Explore Collection","image":"/images/hero/heritage-hero.webp"},{"name":"Avamavi","detail":"Explore Collection","image":"/images/hero/heritage-hero.webp"},{"name":"Avasaali","detail":"Explore Collection","image":"/images/hero/heritage-hero.webp"}] },
  promos: { items: [] as {kicker:string;title:string;text:string;button:string;image:string}[] },
  ages: { heading: "Find your house", items: [] as {name:string;age:string;image:string}[] },
  collections: { items: [] as {title:string;text:string;button:string;image:string}[] },
  featured: { heading: "Featured Products", empty_title: "Our first collection is coming soon", empty_text: "Personalized heritage tees." },
  adventure: { title: "Made for Every Adventure", text: "Quality, comfort and style for every season.", button: "Explore the Collection →", image: "/images/heritage/maragoli-hills.webp" },
  benefits: { items: [
    { title: "Delivery enquiries", text: "To the Maragoli and beyond" },
    { title: "Personal service", text: "Order directly on WhatsApp" },
    { title: "Premium quality", text: "Heritage, crafted to wear" },
  ] },
};
export type HomeContent = typeof HOME_DEFAULTS;
export type HomeKey = keyof HomeContent;
export const HOME_LABELS: Record<HomeKey, string> = {
  layout: "Homepage layout and links", help: "Customer support and policies", footer: "Footer and social links", storefront: "Storefront settings", hero: "Hero (top slideshow)", categories: "Category circles", promos: "Promo cards", ages: "House directory",
  collections: "Heritage collections", featured: "Featured products", adventure: "Adventure strip", benefits: "Benefits row",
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
  if (!supabase) {
    if (options?.strict) throw new Error("Store content is not connected yet.");
    return HOME_DEFAULTS;
  }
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
    if (!supabase) { setUrl(""); return; }
    let live = true;
    supabase.storage.from("marketing-assets").createSignedUrl(value, 3600).then(({ data }) => live && setUrl(data?.signedUrl ?? ""));
    return () => { live = false; };
  }, [value, isPath]);
  return url;
}

