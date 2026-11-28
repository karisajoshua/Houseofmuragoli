import {createFileRoute} from "@tanstack/react-router";
import {useEffect,useState} from "react";
import AdminGate,{adminHead} from "@/components/admin/AdminGate";
import ProductImage from "@/components/ProductImage";

import {allRows} from "@/lib/adminData";
import {useIsAdmin} from "@/hooks/useAuth";
import type {Tables} from "@/integrations/supabase/types";
export const Route=createFileRoute("/admin/media")({head:adminHead("Product media library"),component:Media});
function Media(){const allowed=useIsAdmin()==="allowed";const [images,setImages]=useState<Tables<"product_images">[]>([]);const [products,setProducts]=useState<Tables<"products">[]>([]);const [search,setSearch]=useState("");const [error,setError]=useState("");useEffect(()=>{if(allowed)Promise.all([allRows("product_images"),allRows("products")]).then(([i,p])=>{setImages(i);setProducts(p);}).catch(e=>setError(String(e)));},[allowed]);const name=(id:string)=>products.find(p=>p.id===id)?.name||"Product";const visible=images.filter(i=>`${name(i.product_id)} ${i.alt_text??""}`.toLowerCase().includes(search.toLowerCase()));return <AdminGate title="Media library"><input aria-label="Search media" placeholder="Search product photos" className="mb-6 w-full rounded-md border p-3" value={search} onChange={e=>setSearch(e.target.value)}/>{error&&<p role="alert">{error}</p>}<div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">{visible.map(i=><article key={i.id} className="min-w-0 rounded-lg border"><ProductImage path={i.storage_path} alt={i.alt_text||name(i.product_id)} className="aspect-square"/><div className="p-3"><p className="break-words text-sm font-semibold">{name(i.product_id)}</p><p className="mt-1 text-xs text-muted-foreground">Photo {i.sort_order+1}</p></div></article>)}</div>{!visible.length&&<p className="py-8 text-muted-foreground">No photos found.</p>}</AdminGate>;}
