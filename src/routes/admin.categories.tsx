import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { Pencil, Plus, X } from "lucide-react";
import AdminGate, { adminHead } from "@/components/admin/AdminGate";
import { Button } from "@/components/ui/button";
import { Field, TextField, fieldClass } from "@/components/admin/Fields";
import { useIsAdmin } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { allRows } from "@/lib/adminData";
import { canUseCategoryParent, slugify } from "@/lib/adminCatalog";
import type { Tables } from "@/integrations/supabase/types";
export const Route = createFileRoute("/admin/categories")({head:adminHead("Houses & subclans"),component:Categories});
function Categories(){
 const allowed=useIsAdmin()==="allowed";const [items,setItems]=useState<Tables<"categories">[]>([]);const [f,setF]=useState({id:"",name:"",slug:"",parent_id:""});const [message,setMessage]=useState("");const [busy,setBusy]=useState(false);
 async function refresh(){try{setItems(await allRows("categories"));}catch(e){setMessage(String(e));}}
 useEffect(()=>{if(allowed)void refresh();},[allowed]);
 async function save(e:FormEvent){e.preventDefault();if(!supabase||!allowed)return;if(!canUseCategoryParent(items,f.id,f.parent_id||null))return setMessage("Choose a parent outside this category’s descendants.");setBusy(true);const payload={name:f.name.trim(),slug:f.slug,parent_id:f.parent_id||null};const {error}=f.id?await supabase.from("categories").update(payload).eq("id",f.id):await supabase.from("categories").insert(payload);setBusy(false);setMessage(error?.message||"Category saved");if(!error){setF({id:"",name:"",slug:"",parent_id:""});await refresh();}}
 return <AdminGate title="Houses & subclans"><form onSubmit={save} className="grid gap-4 border-t py-6 md:grid-cols-3"><TextField label="Name" required value={f.name} onChange={e=>setF({...f,name:e.target.value,slug:f.id?f.slug:slugify(e.target.value)})}/><TextField label="Slug" required pattern="[a-z0-9]+(?:-[a-z0-9]+)*" value={f.slug} onChange={e=>setF({...f,slug:e.target.value})}/><Field label="Parent house or subclan"><select className={fieldClass} value={f.parent_id} onChange={e=>setF({...f,parent_id:e.target.value})}><option value="">House (top level)</option>{items.filter(c=>canUseCategoryParent(items,f.id,c.id)).map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</select></Field><div className="flex gap-2"><Button disabled={busy}><Plus/>{f.id?"Save category":"Add category"}</Button>{f.id&&<Button type="button" variant="ghost" onClick={()=>setF({id:"",name:"",slug:"",parent_id:""})}><X/>Cancel</Button>}</div></form><p role="status" className="mb-4 text-sm">{message}</p><div>{items.sort((a,b)=>a.name.localeCompare(b.name)).map(c=><article key={c.id} className="flex justify-between gap-4 border-b py-4"><div><strong>{c.name}</strong><p className="text-sm text-muted-foreground">{c.parent_id?`${items.find(p=>p.id===c.parent_id)?.name} / `:""}{c.slug}</p></div><Button variant="ghost" size="icon" title={`Edit ${c.name}`} onClick={()=>setF({id:c.id,name:c.name,slug:c.slug,parent_id:c.parent_id||""})}><Pencil/></Button></article>)}</div></AdminGate>;
}

