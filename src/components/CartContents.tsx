import {cartLineKey} from "@/lib/cartTypes";
import {Link} from "@tanstack/react-router";
import {useEffect,useState} from "react";
import {Minus,Plus} from "lucide-react";
import {useCart} from "@/components/CartProvider";
import ProductImage from "@/components/ProductImage";
import {supabase} from "@/integrations/supabase/client";
import {cartDiscount} from "@/lib/cartDiscount";
import {money} from "@/lib/money";
import {variantGallery} from "@/lib/catalog";
export function CartItems(){
 const {items,remove,setQuantity,setDrawerOpen}=useCart();
 const [images,setImages]=useState<Record<string,string>>({});
 const ids=[...new Set(items.map(i=>i.productId))].sort().join(",");
 const choices=items.map(i=>`${i.productId}:${i.variantId}`).sort().join(",");
 useEffect(()=>{if(!ids||!supabase)return;let live=true;void supabase.from("products").select("id,product_images(id,storage_path,sort_order,variant_id),product_variants(id,color,image_id)").in("id",ids.split(",")).then(({data})=>{if(live)setImages(Object.fromEntries(items.map(i=>{const p=data?.find(p=>p.id===i.productId);const selected=p?.product_variants.find(v=>v.id===i.variantId);return [i.variantId,p?variantGallery(p.product_images,p.product_variants,selected)[0]?.storage_path??"":""]})))});return()=>{live=false}},[ids,choices]);
 return <div className="divide-y">{items.map(i=><article key={cartLineKey(i)} className="flex gap-4 py-5"><Link to="/product/$slug" params={{slug:i.slug}} onClick={()=>setDrawerOpen(false)} className="w-24 shrink-0"><ProductImage path={images[i.variantId]||null} alt={i.name} className="aspect-square w-full"/></Link><div className="min-w-0 flex-1"><Link to="/product/$slug" params={{slug:i.slug}} onClick={()=>setDrawerOpen(false)} className="font-semibold">{i.name}</Link><p className="mt-1 text-xs text-slate-600">{[i.color,i.size].filter(Boolean).join(" / ")}</p>{i.personalization&&<p className="mt-1 text-xs break-words">Personalization: {i.personalization}</p>}<p className="mt-1 text-sm">{money(i.priceCents,i.currency)} each</p><div className="mt-3 flex flex-wrap items-center gap-3"><div className="flex items-center border"><button aria-label={`Decrease quantity of ${i.name}`} disabled={i.quantity<=1} className="flex size-11 items-center justify-center disabled:opacity-40" onClick={()=>setQuantity(cartLineKey(i),i.quantity-1)}><Minus size={15}/></button><span className="min-w-6 text-center text-sm">{i.quantity}</span><button aria-label={`Increase quantity of ${i.name}`} disabled={i.quantity>=99} className="flex size-11 items-center justify-center disabled:opacity-40" onClick={()=>setQuantity(cartLineKey(i),i.quantity+1)}><Plus size={15}/></button></div><button className="min-h-11 text-xs underline" onClick={()=>remove(cartLineKey(i))}>Remove</button></div></div><strong className="text-sm">{money(i.priceCents*i.quantity,i.currency)}</strong></article>)}</div>
}
export function CartSummary({drawer=false}:{drawer?:boolean}){
 const {subtotal,items,setDrawerOpen}=useCart(); const discount=cartDiscount(items);
 return <div className="space-y-4"><div className="flex justify-between font-semibold"><span>Subtotal</span><span>{money(subtotal)}</span></div>{discount>0&&<><div className="flex justify-between"><span>5% tee discount</span><span>− {money(discount)}</span></div><div className="flex justify-between font-semibold"><span>Estimated total</span><span>{money(subtotal-discount)}</span></div></>}<p className="text-xs leading-relaxed text-slate-600">Delivery, discounts, prices and availability are confirmed with us before payment.</p><Link to="/checkout" onClick={()=>setDrawerOpen(false)} className="block min-h-12 rounded-sm bg-[#304737] px-4 py-3 text-center font-semibold text-white">Checkout</Link>{drawer&&<Link to="/cart" onClick={()=>setDrawerOpen(false)} className="block min-h-12 rounded-sm border border-[#304737] px-4 py-3 text-center font-semibold">View shopping bag</Link>}</div>
}

