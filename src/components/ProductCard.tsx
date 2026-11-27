import ColorSwatch from "@/components/ColorSwatch";
import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import ProductImage from "@/components/ProductImage";
import ProductBanner from "@/components/ProductBanner";
import { useCart } from "@/components/CartProvider";
import { defaultPurchasableVariant, firstImage, variantGallery } from "@/lib/catalog";
import { money } from "@/lib/money";
export const productCardSelect = "id,name,slug,product_banner,product_variants(id,size,color,price_cents,compare_at_price_cents,currency,active,stock_quantity,image_id),product_images(id,storage_path,sort_order,variant_id)" as const;
export type CardProduct = { id: string; name: string; slug: string; product_banner: unknown; product_variants: { id: string; size: string | null; color: string | null; price_cents: number; compare_at_price_cents: number | null; currency: string; active: boolean; stock_quantity: number; image_id:string|null }[]; product_images: { id:string; variant_id:string|null; storage_path: string; sort_order: number }[] };
export default function ProductCard({ product: p }: { product: CardProduct }) {
  const { add } = useCart();
  const active = p.product_variants.filter((v) => v.active);
  const colors = [...new Set(active.map(v=>v.color).filter((v):v is string=>!!v))];
  const available = active.filter((v) => v.stock_quantity > 0);
  const [choosing, setChoosing] = useState(false);
  const [id, setId] = useState(defaultPurchasableVariant(active)?.id ?? "");
  const [message, setMessage] = useState("");
  const selected = available.find((x) => x.id === id) ?? defaultPurchasableVariant(active);
  const v=selected;
  const image=variantGallery(p.product_images,active,selected)[0]?.storage_path??firstImage(p.product_images);
  function addSelected() {
    if (!selected || selected.stock_quantity <= 0) return;
    add({ variantId: selected.id, productId: p.id, slug: p.slug, name: p.name, size: selected.size, color: selected.color, currency: selected.currency, priceCents: selected.price_cents, quantity: 1 });
    setMessage("Added to cart");
  }
  return <article className="flex min-w-0 flex-col overflow-hidden bg-white">
    <Link to="/product/$slug" params={{ slug: p.slug }} className="block"><ProductImage path={image} alt={p.name} className="aspect-square w-full" /><ProductBanner banner={p.product_banner} /><div className="py-3"><h3 className="line-clamp-2 min-h-10 text-sm font-semibold">{p.name}</h3><p className="mt-2 text-sm font-bold">{v ? money(v.price_cents, v.currency) : "Unavailable"}{v?.compare_at_price_cents && v.compare_at_price_cents > v.price_cents ? <del className="ml-2 font-normal text-muted-foreground">{money(v.compare_at_price_cents, v.currency)}</del> : null}</p></div></Link>
    <div className="mt-auto space-y-2 pb-3">{colors.length>0&&<div className="flex flex-wrap gap-1" aria-label="Available colours">{colors.map(c=><ColorSwatch key={c} color={c} selected={selected?.color===c} onSelect={()=>{const next=available.find(v=>v.color===c&&v.size===selected?.size)??available.find(v=>v.color===c);if(next){setId(next.id);setChoosing(true);setMessage("")}else{setMessage("This colour is currently sold out")}}}/>)}</div>}{choosing && <select aria-label={`Size and colour for ${p.name}`} className="w-full rounded-md border bg-background p-2 text-sm" value={selected?.id ?? ""} onChange={(e) => setId(e.target.value)}>{available.map((x) => <option key={x.id} value={x.id}>{[x.size,x.color].filter(Boolean).join(" / ") || "One size"} — {money(x.price_cents,x.currency)}</option>)}</select>}<Button className="min-h-11 h-auto w-full whitespace-normal py-2.5" disabled={!available.length} onClick={() => available.length > 1 && !choosing ? setChoosing(true) : addSelected()}><ShoppingBag />{!available.length ? "Sold out" : available.length > 1 && !choosing ? "Quick shop" : "Add to cart"}</Button>{message && <p role="status" className="text-xs">{message}{message==="Added to cart"&&<> · <Link to="/cart" className="underline">View cart</Link></>}</p>}</div>
  </article>;
}
