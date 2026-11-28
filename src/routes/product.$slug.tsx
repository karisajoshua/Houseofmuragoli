import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import ProductImage from "@/components/ProductImage";
import { useCart } from "@/components/CartProvider";
import { supabase } from "@/integrations/supabase/client";
import { money } from "@/lib/money";
import { defaultPurchasableVariant, firstImage, variantGallery } from "@/lib/catalog";
import { Button } from "@/components/ui/button";
import ProductReviews from "@/components/ProductReviews";
import ProductBanner from "@/components/ProductBanner";
import VariantOptions from "@/components/VariantOptions";
import ProductCard, { productCardSelect, type CardProduct } from "@/components/ProductCard";
import { ShoppingBag } from "lucide-react";

export const Route = createFileRoute("/product/$slug")({
  loader: async ({ params }) => {
    if (!supabase) throw notFound();
    const { data: p, error } = await supabase
      .from("products")
      .select("id,name,slug,product_banner,description,seo_title,seo_description,material,care_instructions,key_features,specifications,whats_in_box,product_variants(id,size,color,currency,price_cents,compare_at_price_cents,image_id,stock_quantity,active),product_images(id,storage_path,sort_order,alt_text,variant_id)")
      .eq("slug", params.slug)
      .eq("status", "active")
      .maybeSingle();
    if (error) throw new Error("Could not load this product. Please try again.");
    if (!p) throw notFound();
    return p;
  },
  head: ({ loaderData }) => {
    const t = loaderData ? `${loaderData.seo_title || loaderData.name} | House of Mulogoli` : "Product | House of Mulogoli";
    const d = loaderData?.seo_description || loaderData?.description || "Premium heritage apparel celebrating Maragoli identity.";
    return {
      links:loaderData?[{rel:"canonical",href:`/product/${encodeURIComponent(loaderData.slug)}`}]:[],
      meta: [
        { title: t },
        { name: "description", content: d },
        { property: "og:title", content: t },
        { property: "og:description", content: d },
        { property: "og:type", content: "product" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  notFoundComponent: () => <main className="mx-auto max-w-xl px-5 py-20 text-center"><h1 className="font-serif text-3xl">Product not found</h1></main>,
  component: ProductPage,
});

function ProductPage() {
  const p = Route.useLoaderData();
  const variants = (p.product_variants || [])
    .filter((v) => v.active)
    .map((v) => ({ variantId: v.id, productId: p.id, slug: p.slug, name: p.name, size: v.size, color: v.color, currency: v.currency, priceCents: v.price_cents, stock: v.stock_quantity }));
  const { add } = useCart();
  const [id, setId] = useState(defaultPurchasableVariant(p.product_variants)?.id || "");
  const [personalization,setPersonalization]=useState("");
  const [quantity,setQuantity]=useState(1);
  const [message, setMessage] = useState("");
  const [related,setRelated]=useState<CardProduct[]>([]);
  useEffect(()=>{let live=true;setId(defaultPurchasableVariant(p.product_variants)?.id||"");setMessage("");setQuantity(1);setPersonalization("");if(!supabase)return;void supabase.from("products").select(productCardSelect).eq("status","active").neq("id",p.id).limit(4).then(({data})=>{if(live)setRelated(data??[])});return()=>{live=false}},[p.id]);
  const selectedVariant = p.product_variants.find(v=>v.id===id && v.active) ?? defaultPurchasableVariant(p.product_variants);
  const selected = variants.find(v => v.variantId === selectedVariant?.id);
  const photos = variantGallery(p.product_images, p.product_variants.filter(v=>v.active), selectedVariant);

  return (
    <>
    <main className="mx-auto max-w-[1440px] px-4 py-6 text-[#304737] md:px-8">
      <nav aria-label="Breadcrumb" className="mb-5 text-xs"><Link to="/">Home</Link> / <Link to="/shop">Shop</Link> / {p.name}</nav>
      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
      <div className="min-w-0"><ProductBanner banner={p.product_banner}/><div className="flex snap-x snap-mandatory gap-2 overflow-x-auto md:grid md:grid-cols-2 md:overflow-visible">{photos.length?photos.map(i=><div key={i.id} className="w-[88%] shrink-0 snap-start md:w-full"><ProductImage path={i.storage_path} alt={i.alt_text||p.name} className="aspect-square w-full"/></div>):<ProductImage path={firstImage(p.product_images)} alt={p.name} className="aspect-square w-full"/>}</div>{photos.length>1&&<p className="mt-2 text-center text-xs md:hidden">Swipe to view all {photos.length} photos</p>}</div>
      <div className="min-w-0">
        <p className="mb-2 text-sm uppercase tracking-widest text-brand-rose">House of Mulogoli collection</p>
        <h1 className="mb-5 break-words font-bold text-3xl md:text-4xl text-[#304737]">{p.name}</h1>
        <p className="mb-6 text-2xl font-bold">
          {selected ? money(selected.priceCents, selected.currency) : "Coming soon"}
          {selectedVariant?.compare_at_price_cents && selected && selectedVariant.compare_at_price_cents > selected.priceCents ? <del className="ml-3 text-base font-normal text-muted-foreground">{money(selectedVariant.compare_at_price_cents,selected.currency)}</del> : null}
        </p>
        {variants.length ? (
          <div className="space-y-4">
            <VariantOptions variants={p.product_variants} selected={selectedVariant} photos={p.product_images} onSelect={value => { setId(value); setQuantity(1); setMessage(""); }} />
            <label className="block">Custom name, subclan or home town (optional)<textarea maxLength={300} value={personalization} onChange={e=>setPersonalization(e.target.value)} className="mt-2 block w-full border p-3"/></label>
            <label className="block">Quantity<input type="number" min={1} max={Math.max(1,Math.min(99,selected?.stock??1))} value={quantity} onChange={e=>setQuantity(Math.max(1,Math.min(99,selected?.stock??1,Math.floor(Number(e.target.value)||1))))} className="ml-3 w-20 border p-2"/></label>
            <Button
              disabled={!selected || selected.stock <= 0}
              className="min-h-12 w-full rounded-sm bg-[#304737] px-8 py-3 font-semibold text-white disabled:opacity-50"
              onClick={() => {
                if (!selected || selected.stock <= 0) return;
                const { stock: _s, ...line } = selected;
                add({ ...line, personalization:personalization.trim(), quantity: Math.min(quantity,selected.stock,99) });
                setMessage(p.name + " added to bag");
              }}
            >
              <ShoppingBag />{selected && selected.stock > 0 ? "Add to cart" : "Sold out"}
            </Button>
            <p className="text-sm text-muted-foreground">{selected && selected.stock > 0 ? "In stock" : "Out of stock"}</p>
            <p aria-live="polite">{message}</p>
          </div>
        ) : (
          <p>Currently unavailable.</p>
        )}
        <a className="mt-4 block underline" href="/help/size">Size guide</a><a className="mt-4 block bg-[#304737] p-3 text-center text-white" href="/custom-orders">Order on WhatsApp / personalize</a><div className="mt-8 space-y-3"><details open className="border-y py-4"><summary className="cursor-pointer font-semibold">Description</summary><p className="mt-3 whitespace-pre-line text-sm leading-7 text-muted-foreground">{p.description || "Premium heritage apparel celebrating Maragoli identity."}</p></details><details className="border-b py-4"><summary className="cursor-pointer font-semibold">Delivery</summary><p className="mt-3 text-sm">Confirm delivery costs and timing on WhatsApp.</p></details>
        {(p.material||p.care_instructions||(p.key_features??[]).length>0)&&<div className="mb-6 border-y py-4 text-sm"><p>{p.material}</p><p className="mt-2 text-muted-foreground">{p.care_instructions}</p><ul className="mt-3 list-inside list-disc">{(p.key_features??[]).filter(Boolean).map((feature,i)=><li key={i}>{feature}</li>)}</ul></div>}
        {Object.keys((p.specifications??{}) as object).length>0&&<dl className="mb-6 text-sm">{Object.entries((p.specifications??{}) as Record<string,string>).map(([key,value])=><div key={key} className="flex justify-between gap-3 border-b py-2"><dt>{key}</dt><dd>{value}</dd></div>)}</dl>}
        {(p.whats_in_box??[]).filter(Boolean).length>0&&<div className="mb-6 text-sm"><h2 className="font-semibold">What's in the box</h2><ul className="mt-2 list-inside list-disc">{(p.whats_in_box??[]).filter(Boolean).map((v,i)=><li key={i}>{v}</li>)}</ul></div>}
</div>
      </div>
      </div>
    </main>
    {related.length>0&&<section className="mx-auto max-w-[1240px] px-4 py-12 md:px-8"><h2 className="mb-6 text-center text-2xl font-bold">You may also like</h2><div className="grid grid-cols-2 gap-4 md:grid-cols-4">{related.map(item=><ProductCard key={item.id} product={item}/>)}</div></section>}
    <ProductReviews productId={p.id} />
    </>
  );
}

