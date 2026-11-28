import {createFileRoute} from "@tanstack/react-router";
import {useEffect,useState} from "react";
import {Download} from "lucide-react";
import AdminGate,{adminHead} from "@/components/admin/AdminGate";
import {Button} from "@/components/ui/button";
import {allRows} from "@/lib/adminData";
import {downloadCsv,paidTotals} from "@/lib/adminCatalog";
import {useIsAdmin} from "@/hooks/useAuth";
import {money} from "@/lib/money";
import type {Tables} from "@/integrations/supabase/types";
export const Route=createFileRoute("/admin/customers")({head:adminHead("Customers"),component:Customers});
function Customers(){const allowed=useIsAdmin()==="allowed";const [orders,setOrders]=useState<Tables<"orders">[]>([]);const [search,setSearch]=useState("");const [error,setError]=useState("");useEffect(()=>{if(allowed)allRows("orders").then(setOrders).catch(e=>setError(String(e)));},[allowed]);const emails=[...new Set(orders.map(o=>o.email))].filter(e=>e.toLowerCase().includes(search.toLowerCase()));const customers=emails.map(email=>{const rows=orders.filter(o=>o.email===email);return {email,orders:rows.length,paid:paidTotals(rows),latest:rows.map(o=>o.created_at).sort().reverse()[0]};});return <AdminGate title="Customers"><div className="mb-6 flex flex-wrap gap-3"><input aria-label="Search customers" placeholder="Search email" className="min-w-0 flex-1 rounded-md border p-3" value={search} onChange={e=>setSearch(e.target.value)}/><Button variant="outline" onClick={()=>downloadCsv("mulogoli-customers.csv",customers.map(c=>({email:c.email,orders:c.orders,last_order:c.latest,paid_spend:Object.entries(c.paid).map(([currency,t])=>money(t.cents,currency)).join("; ")})))}><Download/>Export</Button></div>{error&&<p role="alert">{error}</p>}{customers.map(c=><article key={c.email} className="flex flex-wrap justify-between gap-3 border-b py-4"><div><strong className="break-all">{c.email}</strong><p className="text-sm text-muted-foreground">{c.orders} orders · Last order {c.latest ? new Date(c.latest).toLocaleDateString() : "—"}</p></div><div className="text-sm">{Object.entries(c.paid).map(([currency,t])=><p key={currency}>{money(t.cents,currency)} paid</p>)}</div></article>)}{!customers.length&&<p className="py-8 text-muted-foreground">No customers with orders yet.</p>}</AdminGate>;}
