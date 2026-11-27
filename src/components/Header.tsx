import {loadHomeContent,HOME_DEFAULTS} from "@/lib/homeContent";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Menu, Search, UserRound, ShoppingBag, X, ChevronDown, ChevronRight } from "lucide-react";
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
 useEffect(()=>{void supabase.from("categories").select("id,name,slug,parent_id").order("name").then(({data})=>setCats(data??[]));},[]);
 useEffect(()=>{setOpen(null);setMobile(false);setSearchOpen(false)},[pathname]);
 useEffect(()=>{const handler=(e:KeyboardEvent)=>{if(e.key==="Escape"&&(open||mobile||searchOpen)){setOpen(null);setMobile(false);setSearchOpen(false);trigger.current?.focus()}};window.addEventListener("keydown",handler);return()=>window.removeEventListener("keydown",handler)},[open,mobile,searchOpen]);
 const roots=cats.filter(c=>!c.parent_id);
 const departments:Department[]=[{label:"New In"},...roots.map(c=>({label:c.name,category:c.slug})),{label:"Sale",sale:true}];
 const active=departments.find(d=>d.label===open);
 const parent=cats.find(c=>c.slug===active?.category);
 const children=parent?cats.filter(c=>c.parent_id===parent.id):[];
 const close=()=>{setOpen(null);setMobile(false);setSearchOpen(false)};
 const submit=(e:FormEvent)=>{e.preventDefault();if(!q.trim())return;close();void navigate({to:"/search",search:{q:q.trim()}})};
 const searchForm=<form onSubmit={submit} className="mx-auto flex w-full max-w-[1160px] items-center rounded-full border border-slate-300 bg-white px-4"><Search size={18} aria-hidden/><input aria-label="Search products" placeholder="Search for clothing, shoes and more" value={q} onChange={e=>setQ(e.target.value)} className="min-h-11 min-w-0 flex-1 bg-transparent px-3 text-sm outline-none"/><button type="submit" className="min-h-11 px-2 text-sm font-semibold">Search</button></form>;
 if(pathname.startsWith("/admin"))return null;
 return <header className="sticky top-0 z-40 border-b border-slate-200 bg-white text-[#172453]">
 {settings.announcement_visible&&settings.announcement&&<div className="bg-[#fce5ef] px-4 py-2 text-center text-xs font-semibold">{settings.announcement}</div>}
 <div className="relative mx-auto grid max-w-[1240px] grid-cols-3 items-center px-4 py-2 md:px-8">
 <div className="flex items-center gap-1 lg:hidden"><button aria-label={mobile?"Close navigation":"Open navigation"} aria-controls="mobile-navigation" aria-expanded={mobile} onClick={e=>{trigger.current=e.currentTarget;setMobile(v=>!v);setOpen(null);setSearchOpen(false)}} className="flex size-11 items-center justify-center">{mobile?<X/>:<Menu/>}</button><button aria-label={searchOpen?"Close search":"Open search"} aria-controls="mobile-search" aria-expanded={searchOpen} onClick={e=>{trigger.current=e.currentTarget;setSearchOpen(v=>!v);setMobile(false)}} className="flex size-11 items-center justify-center"><Search/></button></div>
 <span className="hidden text-xs font-semibold lg:block">Canada · CAD</span>
 <Link to="/" onClick={close} className="leo-brand justify-self-center" aria-label="Leo's Children homepage"><span className="leo-crown">♛</span><span className="leo-wordmark">Leo’s</span><span className="leo-brand-sub">C H I L D R E N</span></Link>
 <div className="flex items-center justify-end gap-1"><Link to="/account" aria-label="Account" className="flex size-11 items-center justify-center"><UserRound size={22}/></Link><button type="button" onClick={()=>{close();setDrawerOpen(true)}} aria-label={`Shopping bag, ${count} items`} className="relative flex size-11 items-center justify-center"><ShoppingBag size={22}/><span className="absolute right-0 top-0 rounded-full bg-[#172453] px-1.5 text-xs text-white">{count}</span></button></div>
 </div>
 <nav aria-label="Desktop departments" className="mx-auto hidden max-w-[1240px] flex-wrap items-center justify-center gap-x-6 px-6 lg:flex">{departments.map(d=><button key={d.label} aria-expanded={open===d.label} aria-controls="department-menu" onClick={e=>{trigger.current=e.currentTarget;setOpen(v=>v===d.label?null:d.label)}} className="flex min-h-11 items-center gap-1 text-sm font-semibold hover:underline">{d.label}<ChevronDown size={13}/></button>)}{admin&&<Link to="/admin" className="text-sm">Admin</Link>}</nav>
 <div className="hidden px-6 pb-3 lg:block">{searchForm}</div>
 {searchOpen&&<div id="mobile-search" className="px-4 pb-3 lg:hidden">{searchForm}</div>}
 {open&&!mobile&&<><button aria-label="Close navigation" onClick={close} className="fixed inset-0 top-[180px] -z-10 hidden bg-black/30 lg:block"/><div id="department-menu" className="absolute left-0 right-0 hidden border-t bg-white shadow-lg lg:block"><div className="mx-auto max-w-[1240px] px-8 py-8"><Link to="/shop" search={{category:active?.category,age:active?.age,sale:active?.sale}} onClick={close} className="mb-5 inline-block font-bold underline">Shop all {active?.label}</Link><div className="grid grid-cols-4 gap-8">{children.map(c=><div key={c.id}><Link to="/shop" search={{category:c.slug}} onClick={close} className="font-semibold">{c.name}</Link>{cats.filter(x=>x.parent_id===c.id).map(x=><Link key={x.id} to="/shop" search={{category:x.slug}} onClick={close} className="mt-3 block text-sm hover:underline">{x.name}</Link>)}</div>)}</div></div></div></>}
 {mobile&&<nav id="mobile-navigation" aria-label="Mobile navigation" className="absolute left-0 right-0 max-h-[70dvh] overflow-y-auto border-t bg-white p-4 shadow-xl lg:hidden">{departments.map(d=><div key={d.label} className="border-b"><button className="flex min-h-12 w-full items-center justify-between font-semibold" aria-expanded={open===d.label} onClick={()=>setOpen(v=>v===d.label?null:d.label)}>{d.label}<ChevronRight size={18}/></button>{open===d.label&&<div className="space-y-3 pb-4 pl-4"><Link to="/shop" search={{category:d.category,sale:d.sale}} onClick={close} className="block underline">View all {d.label}</Link>{children.map(c=><div key={c.id}><Link to="/shop" search={{category:c.slug}} onClick={close} className="block font-medium">{c.name}</Link>{cats.filter(x=>x.parent_id===c.id).map(x=><Link key={x.id} to="/shop" search={{category:x.slug}} onClick={close} className="block py-2 pl-4 text-sm">{x.name}</Link>)}</div>)}</div>}</div>)}<Link to="/account" onClick={close} className="block py-4">My account</Link>{admin&&<Link to="/admin" onClick={close}>Admin dashboard</Link>}</nav>}
 </header>
}

