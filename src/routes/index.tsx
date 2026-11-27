import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { loadHomeContent, useImageUrl } from "@/lib/homeContent";
import {safeLink} from "@/lib/marketing";
import { DynamicBanner, HeroBanners } from "@/components/home/HomeMarketing";

type ShopSearch = { age?: "baby" | "kids"; category?: string; sale?: boolean };
const links: ShopSearch[] = [{ age: "baby" }, { category: "girls" }, { category: "boys" }, { category: "shoes" }, {}, { sale: true }];
function Img({value, eager=false,mobile=""}: {value:string; eager?:boolean;mobile?:string}) {
 const url=useImageUrl(value);
 const mobileUrl=useImageUrl(mobile);
 return url ? <picture>{mobileUrl&&<source media="(max-width: 767px)" srcSet={mobileUrl}/>}<img src={url} alt="" loading={eager?"eager":"lazy"} className="absolute inset-0 h-full w-full object-cover"/></picture> : null;
}
export const Route=createFileRoute("/")({
 head:()=>({links:[{rel:"canonical",href:"https://leosshop.vercel.app/"}],meta:[{title:"Leo's | Little Styles. Big Adventures."},{name:"description",content:"Discover children's clothing and footwear at Leo's Shop."}]}),
 loader:async()=>({content:await loadHomeContent()}),component:Home
});
const destination=safeLink;
const button="inline-flex min-h-11 items-center justify-center rounded-sm bg-[#172453] px-7 py-3 text-sm font-semibold text-white hover:bg-[#303e70] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4";
function Home(){
 const {content:c}=Route.useLoaderData();
 const [slide,setSlide]=useState(0);
 const [expanded,setExpanded]=useState(false);
 const [paused,setPaused]=useState(false);
 const [reduced,setReduced]=useState(false);
 useEffect(()=>{const media=window.matchMedia("(prefers-reduced-motion: reduce)");const update=()=>setReduced(media.matches);update();media.addEventListener("change",update);return()=>media.removeEventListener("change",update)},[]);
 const images=c.hero.images.map((image,i)=>({image,mobile:c.hero.mobile_images[i]||""})).filter(x=>!!x.image);
 useEffect(()=>{if(images.length<2||paused||reduced)return;const timer=setInterval(()=>setSlide(i=>(i+1)%images.length),6500);return()=>clearInterval(timer)},[images.length,paused,reduced]);
 const tiles=[...c.categories.items.slice(0,5).map((x,i)=>({title:x.name,image:x.image,search:links[i]})),...c.promos.items.slice(0,2).map((x,i)=>({title:x.title,image:x.image,search:i===1?{category:"shoes"}:{}})),{title:c.categories.items[5]?.name||"Sale",image:c.categories.items[5]?.image||"",search:{sale:true}}];
 const features=[{title:"Baby essentials",text:c.hero.description,button:"Shop baby",image:c.categories.items[0]?.image||"",search:{age:"baby" as const}},...c.collections.items.map((x,i)=>({...x,search:{category:i===0?"girls":"boys"}})),{...c.promos.items[1],image:c.promos.items[1]?.image||c.categories.items[3]?.image||"",search:{category:"shoes"}}];
 return <main className="bg-white text-[#172453]">
 <HeroBanners fallback={<section className="relative isolate flex min-h-[560px] items-end overflow-hidden bg-[#f7e8e8] md:min-h-[520px] md:items-center">
 {images[slide%Math.max(1,images.length)]&&<Img value={images[slide%images.length]?.image||""} mobile={images[slide%images.length]?.mobile||""} eager/>}
 <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent md:bg-gradient-to-r md:from-black/65 md:via-black/15"/>
 <div className="relative mx-auto w-full max-w-[1240px] px-6 py-14 text-white md:px-12"><p className="mb-3 text-xs font-bold tracking-[.18em]">{c.hero.eyebrow}</p><h1 className="max-w-xl text-4xl font-bold leading-tight md:text-6xl">{c.hero.title}<br/>{c.hero.title_accent}</h1><p className="my-5 max-w-md text-sm md:text-base">{c.hero.description}</p><a href={destination(c.layout.hero_destination)} className="inline-flex min-h-11 items-center rounded-sm bg-white px-7 font-semibold text-[#172453]">{c.hero.button.trim()||"Shop New Arrivals"}</a></div>
 {images.length>1&&<div className="absolute bottom-3 right-5 flex items-center gap-1"><button type="button" onClick={()=>{setPaused(!(paused||reduced));setReduced(false)}} aria-label={paused||reduced?"Play slideshow":"Pause slideshow"} className="min-h-11 rounded-sm bg-black/60 px-3 text-sm text-white">{paused||reduced?"Play":"Pause"}</button>{images.map((_,i)=><button key={i} aria-label={`Campaign ${i+1}`} aria-pressed={i===slide} onClick={()=>setSlide(i)} className="flex size-11 items-center justify-center"><span className={`size-2 rounded-full ${i===slide?"bg-white":"bg-white/50"}`}/></button>)}</div>}
 </section>}/>
 {(()=>{const sections:Record<string,ReactNode>={tiles: <>{c.storefront.tiles_visible&&<section className="mx-auto max-w-[1240px] px-4 py-12 md:px-8 md:py-16"><h2 className="mb-7 text-center text-2xl font-bold md:text-3xl">{c.storefront.tiles_heading}</h2><div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">{tiles.map((t,i)=><Link key={i} to="/shop" search={t.search??{}} className="group relative isolate flex aspect-[4/5] items-end overflow-hidden bg-[#f4e9f3]"><Img value={t.image}/><span className="relative w-full bg-white/90 px-3 py-4 text-center text-sm font-semibold group-hover:bg-white">{t.title}</span></Link>)}</div></section>}</>,
circles: <>{c.storefront.circles_visible&&<section aria-label="Quick shopping links" className="mx-auto grid max-w-[1240px] grid-cols-3 gap-5 px-5 pb-12 md:grid-cols-6 md:pb-16">{c.categories.items.map((x,i)=><Link key={i} to="/shop" search={links[i]??{}} className="text-center"><span className="relative mx-auto block aspect-square max-w-36 overflow-hidden rounded-full bg-[#fce5ef]"><Img value={x.image}/></span><span className="mt-3 block text-sm font-semibold">{x.name}</span></Link>)}</section>}</>,
category_banner: <><DynamicBanner placement="category_promotion"/></>,
intro: <>{c.storefront.intro_visible&&<section className="bg-[#fff8ef] px-6 py-14 text-center md:py-20"><h2 className="text-3xl font-bold">{c.adventure.title}</h2><p className="mx-auto my-5 max-w-xl leading-relaxed">{c.adventure.text}</p><a href={destination(c.layout.intro_destination)} className={button}>{c.storefront.intro_button.trim()||"Shop favourites"}</a></section>}</>,
features: <>{c.storefront.features_visible&&<section className="mx-auto max-w-[1240px] space-y-5 px-4 py-12 md:px-8 md:py-16">{features.map((f,i)=><article key={i} className="grid overflow-hidden bg-[#fff8ef] md:grid-cols-2"><div className={`relative aspect-[5/4] bg-[#e9e1f8] ${i%2?"md:order-2":""}`}><Img value={f.image}/></div><div className="flex flex-col items-center justify-center px-7 py-12 text-center md:px-14"><h2 className="text-2xl font-bold md:text-3xl">{f.title}</h2><p className="my-5 max-w-sm leading-relaxed">{f.text}</p><Link to="/shop" search={f.search} className={button}>{f.button?.trim()||"Shop collection"}</Link></div></article>)}</section>}</>,
marketing_banners: <><DynamicBanner placement="featured_products_banner"/><DynamicBanner placement="flash_sale_banner"/><DynamicBanner placement="homepage_secondary"/></>,
benefits: <>{c.storefront.benefits_visible&&<section className="border-y border-[#eee]"><div className="mx-auto grid max-w-[1240px] grid-cols-2 gap-6 px-5 py-10 text-center md:grid-cols-4">{c.benefits.items.map((b,i)=><div key={i}><span aria-hidden className="mb-2 block text-2xl">{["◇","↗","♡","☆"][i]}</span><h3 className="font-semibold">{b.title}</h3><p className="mt-1 text-sm text-slate-600">{b.text}</p></div>)}</div></section>}</>,
community: <>{c.storefront.community_visible&&<section className="mx-auto grid max-w-[1240px] px-4 py-12 md:grid-cols-2 md:px-8"><div className="flex flex-col items-center justify-center bg-[#e9e1f8] px-8 py-14 text-center"><h2 className="text-3xl font-bold">{c.storefront.community_title}</h2><p className="my-5 max-w-sm">{c.storefront.community_text}</p><a href={destination(c.layout.community_destination)} className={button}>{c.storefront.community_button.trim()||"Explore Leo’s"}</a></div><div className="relative aspect-[5/4] bg-[#dceffa]"><Img value={c.adventure.image}/></div></section>}</>,
brand_copy: <>{c.storefront.brand_copy_visible&&<section className="mx-auto max-w-3xl px-6 pb-16 text-center"><h2 className="text-2xl font-bold">{c.storefront.brand_title}</h2><p className="mt-4 text-sm leading-relaxed">{c.storefront.brand_text}</p>{expanded&&<p className="mt-3 text-sm leading-relaxed">{c.storefront.brand_more}</p>}<button className="min-h-11 underline" aria-expanded={expanded} onClick={()=>setExpanded(v=>!v)}>{expanded?"Read less":"Read more"}</button></section>}</>};return [...new Set([...c.layout.section_order,...Object.keys(sections)])].filter(k=>Object.prototype.hasOwnProperty.call(sections,k)).map(k=><div key={k}>{sections[k]}</div>)})()}
 </main>
}

