import {Link,useRouterState} from "@tanstack/react-router";
import {useEffect,useRef,useState} from "react";
import {X,ShoppingBag} from "lucide-react";
import {useCart} from "@/components/CartProvider";
import ProductCard,{productCardSelect,type CardProduct} from "@/components/ProductCard";
import {supabase} from "@/integrations/supabase/client";
import {CartItems,CartSummary} from "@/components/CartContents";
export default function CartDrawer(){
 const {drawerOpen,setDrawerOpen,count,items}=useCart();
 const [recommendations,setRecommendations]=useState<CardProduct[]>([]);
 const ids=[...new Set(items.map(i=>i.productId))].sort().join(",");
 useEffect(()=>{const client=supabase;if(!client||!drawerOpen||!ids){setRecommendations([]);return;}let live=true;setRecommendations([]);const excluded=new Set(ids.split(","));void (async()=>{const {data:current}=await client.from("products").select("categories(id)").in("id",[...excluded]);const categoryIds=new Set((current??[]).map(p=>p.categories?.id).filter(Boolean));const {data}=await client.from("products").select(`${productCardSelect},categories(id)`).eq("status","active").order("created_at",{ascending:false}).limit(100);if(!live)return;const candidates=(data??[]).filter(p=>!excluded.has(p.id)&&p.product_variants.some(v=>v.active&&v.stock_quantity>0));candidates.sort((a,b)=>Number(categoryIds.has(b.categories?.id))-Number(categoryIds.has(a.categories?.id)));setRecommendations(candidates.slice(0,4));})();return()=>{live=false}},[drawerOpen,ids]);
 const dialog=useRef<HTMLDialogElement>(null);
 const path=useRouterState({select:s=>s.location.pathname});
 useEffect(()=>{setDrawerOpen(false)},[path,setDrawerOpen]);
 useEffect(()=>{const el=dialog.current;if(!el)return;if(drawerOpen&&!el.open)el.showModal();else if(!drawerOpen&&el.open)el.close();if(!drawerOpen)return;const previous=document.body.style.overflow;document.body.style.overflow="hidden";return()=>{document.body.style.overflow=previous}},[drawerOpen]);
 return <dialog ref={dialog} aria-labelledby="bag-title" onCancel={()=>setDrawerOpen(false)} onClick={e=>{if(e.target===e.currentTarget)setDrawerOpen(false)}} className="fixed inset-y-0 left-auto right-0 m-0 h-[100dvh] max-h-none w-full max-w-[480px] border-0 bg-white p-0 text-[#172453] backdrop:bg-black/40"><div className="flex h-full flex-col"><header className="flex items-center justify-between border-b px-5 py-4"><h2 id="bag-title" className="text-xl font-bold">Your bag ({count})</h2><button autoFocus aria-label="Close shopping bag" onClick={()=>setDrawerOpen(false)} className="flex size-11 items-center justify-center"><X/></button></header><div className="flex-1 overflow-y-auto px-5">{items.length?<><CartItems/>{recommendations.length>0&&<section className="border-t py-5"><h3 className="mb-1 text-lg font-bold">You may also like</h3><p className="mb-4 text-xs text-slate-600">Discover more styles for your little one.</p><div className="grid grid-cols-2 gap-3">{recommendations.map(p=><ProductCard key={p.id} product={p}/>)}</div></section>}</>:<div className="py-16 text-center"><ShoppingBag className="mx-auto mb-4"/><p>Your bag is empty.</p><Link to="/shop" onClick={()=>setDrawerOpen(false)} className="mt-4 inline-block underline">Continue shopping</Link></div>}</div>{items.length>0&&<footer className="border-t bg-[#fff8ef] p-5"><CartSummary drawer/></footer>}</div></dialog>
}
