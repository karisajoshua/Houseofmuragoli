import ColorSwatch from "@/components/ColorSwatch";
import {useState} from "react";
import ProductCard,{type CardProduct} from "@/components/ProductCard";
import {SlidersHorizontal} from "lucide-react";

export default function CatalogGrid({products,error=false,unavailable=false}:{products:CardProduct[];error?:boolean;unavailable?:boolean}){
 const [size,setSize]=useState("");const [color,setColor]=useState("");const [max,setMax]=useState("");const [stock,setStock]=useState(false);const [sale,setSale]=useState(false);const [sort,setSort]=useState("new");const [limit,setLimit]=useState(24);const [show,setShow]=useState(false);
 const variants=products.flatMap(p=>p.product_variants.filter(v=>v.active));
 const sizes=[...new Set(variants.map(v=>v.size).filter((v):v is string=>!!v))].sort();
 const colors=[...new Set(variants.map(v=>v.color).filter((v):v is string=>!!v))].sort();
 const matching=(p:CardProduct)=>p.product_variants.filter(v=>v.active&&(!size||v.size===size)&&(!color||v.color===color)&&(!max||v.price_cents<=Number(max)*100)&&(!stock||v.stock_quantity>0)&&(!sale||(v.compare_at_price_cents??0)>v.price_cents));
 const filtered=products.filter(p=>matching(p).length>0);
 const price=(p:CardProduct)=>Math.min(...matching(p).map(v=>v.price_cents));
 if(sort==="low")filtered.sort((a,b)=>price(a)-price(b));if(sort==="high")filtered.sort((a,b)=>price(b)-price(a));
 const reset=()=>{setSize("");setColor("");setMax("");setStock(false);setSale(false);setLimit(24)};
 const selectClass="mt-2 min-h-11 w-full rounded-sm border border-slate-300 bg-white px-2 text-sm";
 return <div className="grid gap-6 lg:grid-cols-[210px_minmax(0,1fr)]">
 <button className="flex min-h-11 items-center justify-center gap-2 border lg:hidden" onClick={()=>setShow(v=>!v)} aria-expanded={show}><SlidersHorizontal size={18}/> Filters</button>
 <aside className={`space-y-5 border-slate-200 lg:block lg:border-r lg:pr-5 ${show?"block":"hidden"}`} aria-label="Product filters"><div className="flex items-center justify-between"><h2 className="font-bold">Filters</h2><button className="text-xs underline" onClick={reset}>Clear all</button></div>
 <label className="block text-sm font-semibold">Size<select className={selectClass} value={size} onChange={e=>{setSize(e.target.value);setLimit(24)}}><option value="">All sizes</option>{sizes.map(s=><option key={s}>{s}</option>)}</select></label>
 <div><h3 className="text-sm font-semibold">Colour</h3><div className="mt-2 flex flex-wrap gap-1">{colors.map(c=><ColorSwatch key={c} color={c} selected={color===c} onSelect={()=>{setColor(v=>v===c?"":c);setLimit(24)}}/>)}</div><p className="mt-1 text-xs">{color||"All colours"}</p></div>
 <label className="block text-sm font-semibold">Maximum price (KES)<input className={selectClass} type="number" min="0" value={max} placeholder="Any price" onChange={e=>{setMax(e.target.value);setLimit(24)}}/></label>
 <label className="flex min-h-11 items-center gap-2 text-sm"><input type="checkbox" checked={stock} onChange={e=>setStock(e.target.checked)}/> In stock only</label><label className="flex min-h-11 items-center gap-2 text-sm"><input type="checkbox" checked={sale} onChange={e=>setSale(e.target.checked)}/> On sale</label>
 <button className="min-h-11 w-full bg-[#172453] text-white lg:hidden" onClick={()=>setShow(false)}>Show {filtered.length} products</button></aside>
 <section className="min-w-0"><div className="mb-5 flex flex-wrap items-center justify-between gap-3"><p aria-live="polite" className="text-sm">{filtered.length} products</p><label className="flex items-center gap-2 text-sm">Sort by <select className="min-h-11 border bg-white px-2" aria-label="Sort by" value={sort} onChange={e=>setSort(e.target.value)}><option value="new">Newest / relevance</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></label></div>
 {unavailable?<div className="bg-[#fff8ef] p-8 text-center"><h3 className="font-serif text-2xl">Make it yours.</h3><p className="my-4">For current styles, sizes and availability, speak to us or personalise your heritage tee.</p><a className="inline-block border px-5 py-3" href="/custom-orders">Create your heritage order</a></div>:error?<p role="alert">Unable to load products. Please try again.</p>:!filtered.length?<div className="bg-[#fff8ef] p-8 text-center"><h3 className="font-semibold">No matching products</h3><button className="mt-3 underline" onClick={reset}>Clear filters</button></div>:<div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">{filtered.slice(0,limit).map(p=><ProductCard key={p.id} product={{...p,product_variants:matching(p)}}/>)}</div>}
 {filtered.length>limit&&<div className="mt-8 text-center"><button className="min-h-11 border border-[#172453] px-8" onClick={()=>setLimit(v=>v+24)}>Load more</button></div>}</section></div>
}

