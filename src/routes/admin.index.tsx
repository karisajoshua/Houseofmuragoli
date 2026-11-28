import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowUpRight, Package, ShoppingBag, AlertTriangle, Banknote, RefreshCw } from "lucide-react";
import AdminGate, { adminHead } from "@/components/admin/AdminGate";
import { Button } from "@/components/ui/button";
import { useIsAdmin } from "@/hooks/useAuth";
import { allRows } from "@/lib/adminData";
import { paidTotals } from "@/lib/adminCatalog";
import { money } from "@/lib/money";
import type { Tables } from "@/integrations/supabase/types";

export const Route = createFileRoute("/admin/")({ head: adminHead("Store overview"), component: Dashboard });
function Dashboard() {
  const allowed = useIsAdmin() === "allowed";
  const [data, setData] = useState<{products: Tables<"products">[]; variants: Tables<"product_variants">[]; orders: Tables<"orders">[]; images: Tables<"product_images">[]; items: Tables<"order_items">[]} | null>(null);
  const [period, setPeriod] = useState("30"); const [error, setError] = useState("");
  async function refresh() { try { const [products, variants, orders, images, items] = await Promise.all([allRows("products"),allRows("product_variants"),allRows("orders"),allRows("product_images"),allRows("order_items")]); setData({products,variants,orders,images,items}); setError(""); } catch(e) { setError(e instanceof Error ? e.message : "Unable to load overview"); } }
  useEffect(() => { if(allowed) void refresh(); }, [allowed]);
  const orders = data?.orders.filter(o => period === "all" || Date.parse(o.created_at) >= Date.now()-Number(period)*86400000) ?? [];
  const totals = paidTotals(orders);
  const low = data?.variants.filter(v => v.active && v.stock_quantity <= v.low_stock_threshold) ?? [];
  const name = (id: string) => data?.products.find(p=>p.id===id)?.name ?? "Product";
  const paidIds = new Set(orders.filter(o=>o.payment_status==="paid" && !["cancelled","refunded"].includes(o.status)).map(o=>o.id));
  const top = Object.values((data?.items ?? []).filter(i=>paidIds.has(i.order_id)).reduce<Record<string,{id:string|null; name:string; qty:number}>>((acc,i)=>{const key=i.product_id ?? i.name; acc[key]={id:i.product_id,name:i.name,qty:(acc[key]?.qty??0)+i.quantity};return acc;},{})).sort((a,b)=>b.qty-a.qty).slice(0,5);
  return <AdminGate title="Store overview">
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3"><select aria-label="Reporting period" value={period} onChange={e=>setPeriod(e.target.value)} className="rounded-md border bg-background p-2 text-sm"><option value="1">Last 24 hours</option><option value="7">Last 7 days</option><option value="30">Last 30 days</option><option value="365">Last 12 months</option><option value="all">All time</option></select><div className="flex gap-2"><Button variant="outline" size="icon" title="Refresh overview" onClick={()=>void refresh()}><RefreshCw /></Button></div></div>
    {error && <p role="alert" className="mb-4 text-destructive">{error}</p>}
    {!data ? <p role="status">Loading store overview…</p> : <>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[{label:"Paid sales",icon:Banknote,value:Object.entries(totals).map(([c,t])=>money(t.cents,c)).join(" · ") || money(0,"KES"),detail:`${Object.values(totals).reduce((s,t)=>s+t.orders,0)} paid orders`},{label:"Orders",icon:ShoppingBag,value:orders.length,detail:`${orders.filter(o=>o.payment_status==="unpaid").length} awaiting payment`},{label:"Products",icon:Package,value:data.products.length,detail:`${data.products.filter(p=>p.status==="active").length} published · ${data.products.filter(p=>p.status==="draft").length} drafts`},{label:"Stock alerts",icon:AlertTriangle,value:low.length,detail:`${low.filter(v=>v.stock_quantity===0).length} out of stock`}].map(m=><article className="rounded-lg border p-5" key={m.label}><div className="flex items-center justify-between text-sm text-muted-foreground">{m.label}<m.icon className="size-4 text-primary" /></div><p className="my-3 break-words text-2xl font-semibold">{m.value}</p><p className="text-xs text-muted-foreground">{m.detail}</p></article>)}
      </div>
      <div className="mt-8 grid gap-8 xl:grid-cols-2">
        <section className="min-w-0 border-t pt-5"><div className="mb-5 flex justify-between"><h2 className="text-lg font-semibold">Recent orders</h2><Button asChild variant="link" size="sm"><Link to="/admin/orders">All orders<ArrowUpRight /></Link></Button></div>{!orders.length ? <p className="py-8 text-muted-foreground">No orders in this period.</p> : orders.sort((a,b)=>b.created_at.localeCompare(a.created_at)).slice(0,6).map(o=><div key={o.id} className="flex flex-wrap justify-between gap-2 border-b py-3 text-sm"><div><strong>#{o.id.slice(0,8)}</strong><p className="break-all text-muted-foreground">{o.email}</p></div><div className="text-right"><p>{money(o.total_cents,o.currency)}</p><p className="text-xs text-muted-foreground">{o.payment_status} · {o.status}</p></div></div>)}</section>
        <section className="min-w-0 border-t pt-5"><div className="mb-5 flex justify-between"><h2 className="text-lg font-semibold">Inventory attention</h2><Button asChild variant="link" size="sm"><Link to="/admin/inventory">Inventory<ArrowUpRight /></Link></Button></div>{!low.length ? <p className="py-8 text-muted-foreground">No stock alerts.</p> : low.slice(0,6).map(v=><Link key={v.id} to="/admin/inventory" className="flex justify-between gap-3 border-b py-3 text-sm"><div><strong>{name(v.product_id)}</strong><p className="text-muted-foreground">{v.sku}</p></div><span className={v.stock_quantity===0?"text-destructive":"text-primary"}>{v.stock_quantity} left</span></Link>)}</section>
        <section className="border-t pt-5"><h2 className="mb-5 text-lg font-semibold">Best sellers</h2>{!top.length?<p className="py-8 text-muted-foreground">No paid sales in this period.</p>:top.map((p,i)=><div key={p.id ?? p.name} className="flex justify-between border-b py-3 text-sm"><span>{i+1}. {p.name}</span><strong>{p.qty} units</strong></div>)}</section>
        <section className="border-t pt-5"><h2 className="mb-5 text-lg font-semibold">Catalog health</h2>{[{label:"Products without photos",count:data.products.filter(p=>!data.images.some(i=>i.product_id===p.id)).length},{label:"Products without active variants",count:data.products.filter(p=>!data.variants.some(v=>v.product_id===p.id&&v.active)).length},{label:"Uncategorized products",count:data.products.filter(p=>!p.category_id).length},{label:"Featured products",count:data.products.filter(p=>p.featured).length}].map(a=><div key={a.label} className="flex justify-between border-b py-3 text-sm"><span>{a.label}</span><strong>{a.count}</strong></div>)}</section>
      </div>
    </>}
  </AdminGate>;
}
