import {loadHomeContent,HOME_DEFAULTS} from "@/lib/homeContent";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Menu, Search, UserRound, ShoppingBag, X, ChevronDown, ChevronRight, Globe2 } from "lucide-react";
import Brand from "@/components/Brand";
import { useCart } from "@/components/CartProvider";
import { useIsAdmin } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";

type Category={id:string;name:string;slug:string;parent_id:string|null};
type Department={label:string;category?:string;age?:string;sale?:boolean};
export default function Header(){
 const {count,setDrawerOpen}=useCart();
 const admin=useIsAdmin()==="allowed";
 const navigate=useNavigate();
 const pathname=useRouterState({select:s=>s.location.pathname});
 const [settings,setSettings]=useState(HOME_DEFAULTS.storefront);
 useEffect(()=>{void loadHomeContent().then(c=>setSettings(c.storefront))},[pathname]);
 const [cats,setCats]=useState<Category[]>([]);
 const [q,setQ]=useState("");
 const trigger=useRef<HTMLElement|null>(null);
 const [open,setOpen]=useState<string|null>(null);
 const [mobile,setMobile]=useState(false);
 const [searchOpen,setSearchOpen]=useState(false);
 useEffect(()=>{if(!supabase)return;void supabase.from("categories").select("id,name,slug,parent_id").order("name").then(({data})=>setCats(data??[]));},[]);
 useEffect(()=>{setOpen(null);setMobile(false);setSearchOpen(false)},[pathname]);
 useEffect(()=>{const handler=(e:KeyboardEvent)=>{if(e.key==="Escape"&&(open||mobile||searchOpen)){setOpen(null);setMobile(false);setSearchOpen(false);trigger.current?.focus()}};window.addEventListener("keydown",handler);return()=>window.removeEventListener("keydown",handler)},[open,mobile,searchOpen]);
 const roots=cats.filter(c=>!c.parent_id);
 const departments:Department[]=[{label:"New In"},...(roots.length ? roots.map(c=>({label:c.name,category:c.slug})) : [{label:"Men",category:"men"},{label:"Women",category:"women"},{label:"Unisex",category:"unisex"},{label:"Collections"}]),...(roots.length ? [{label:"Sale",sale:true}] : [])];
 const active=departments.find(d=>d.label===open);
 const parent=cats.find(c=>c.slug===active?.category);
 const children=parent?cats.filter(c=>c.parent_id===parent.id):[];
 const close=()=>{setOpen(null);setMobile(false);setSearchOpen(false)};
 const submit=(e:FormEvent)=>{e.preventDefault();if(!q.trim())return;close();void navigate({to:"/search",search:{q:q.trim()}})};
 const searchForm=<form onSubmit={submit} className="mx-auto flex w-full max-w-[1160px] items-center border border-[#b69755] bg-white px-4"><Search size={18} aria-hidden/><input aria-label="Search products" placeholder="Search the collection" value={q} onChange={e=>setQ(e.target.value)} className="min-h-11 min-w-0 flex-1 bg-transparent px-3 text-sm outline-none"/><button type="submit" className="min-h-11 px-2 text-sm font-semibold">Search</button></form>;
 if(pathname.startsWith("/admin"))return null;
 return <header className="hom-header">
 <div className="hom-topbar"><span className="hom-country"><Globe2 size={13}/> Kenya (KES)</span>{settings.announcement_visible&&settings.announcement&&<p>{settings.announcement}</p>}<div><a href="/account/orders">Track Order</a><a href="/account"><UserRound size={13}/> My Account</a></div></div>
 <div className="hom-header-main">
 <div className="hom-mobile-actions"><button aria-label={mobile?"Close navigation":"Open navigation"} aria-controls="mobile-navigation" aria-expanded={mobile} onClick={e=>{trigger.current=e.currentTarget;setMobile(v=>!v);setOpen(null);setSearchOpen(false)}} className="hom-icon-button">{mobile?<X/>:<Menu/>}</button></div>
 <Brand onClick={close}/>
 <nav aria-label="Desktop departments" className="hom-desktop-nav">{departments.map(d=><button key={d.label} aria-expanded={open===d.label} aria-controls="department-menu" onClick={e=>{trigger.current=e.currentTarget;setOpen(v=>v===d.label?null:d.label)}}>{d.label}{d.label!=="New In"&&d.label!=="Unisex"&&<ChevronDown size={12}/>}</button>)}<Link to="/our-roots" onClick={close}>Our Heritage</Link><Link to="/about" onClick={close}>Our Story</Link>{admin&&<a href="/admin">Admin</a>}</nav>
 <div className="hom-header-actions"><button type="button" aria-label={searchOpen?"Close search":"Open search"} aria-controls="store-search" aria-expanded={searchOpen} onClick={e=>{trigger.current=e.currentTarget;setSearchOpen(v=>!v);setMobile(false);setOpen(null)}} className="hom-icon-button"><Search size={23}/></button><a href="/account" aria-label="Account" className="hom-icon-button hom-account-icon"><UserRound size={22}/></a><button type="button" onClick={()=>{close();setDrawerOpen(true)}} aria-label={`Shopping bag, ${count} items`} className="hom-icon-button hom-bag"><ShoppingBag size={22}/><span>{count}</span></button></div>
 </div>
 {searchOpen&&<div id="store-search" className="hom-search-panel">{searchForm}</div>}
 {open&&!mobile&&<><button aria-label="Close navigation" onClick={close} className="fixed inset-0 top-[106px] -z-10 hidden bg-black/30 lg:block"/><div id="department-menu" className="absolute left-0 right-0 hidden border-t bg-white shadow-lg lg:block"><div className="mx-auto max-w-[1240px] px-8 py-8"><Link to="/shop" search={{category:active?.category,age:active?.age,sale:active?.sale}} onClick={close} className="mb-5 inline-block font-bold underline">Shop all {active?.label}</Link><div className="grid grid-cols-4 gap-8">{children.map(c=><div key={c.id}><Link to="/shop" search={{category:c.slug}} onClick={close} className="font-semibold">{c.name}</Link>{cats.filter(x=>x.parent_id===c.id).map(x=><Link key={x.id} to="/shop" search={{category:x.slug}} onClick={close} className="mt-3 block text-sm hover:underline">{x.name}</Link>)}</div>)}</div></div></div></>}
 {mobile&&<nav id="mobile-navigation" aria-label="Mobile navigation" className="absolute left-0 right-0 max-h-[70dvh] overflow-y-auto border-t bg-white p-4 shadow-xl lg:hidden">{departments.map(d=><div key={d.label} className="border-b"><button className="flex min-h-12 w-full items-center justify-between font-semibold" aria-expanded={open===d.label} onClick={()=>setOpen(v=>v===d.label?null:d.label)}>{d.label}<ChevronRight size={18}/></button>{open===d.label&&<div className="space-y-3 pb-4 pl-4"><Link to="/shop" search={{category:d.category,sale:d.sale}} onClick={close} className="block underline">View all {d.label}</Link>{children.map(c=><div key={c.id}><Link to="/shop" search={{category:c.slug}} onClick={close} className="block font-medium">{c.name}</Link>{cats.filter(x=>x.parent_id===c.id).map(x=><Link key={x.id} to="/shop" search={{category:x.slug}} onClick={close} className="block py-2 pl-4 text-sm">{x.name}</Link>)}</div>)}</div>}</div>)}<Link to="/our-roots" onClick={close} className="block py-4">Our Heritage</Link><Link to="/about" onClick={close} className="block py-4">Our Story</Link><a href="/custom-orders" onClick={close} className="block py-4">Custom orders</a><a href="/account" onClick={close} className="block py-4">My account</a>{admin&&<a href="/admin" onClick={close}>Admin dashboard</a>}</nav>}
 </header>
}

