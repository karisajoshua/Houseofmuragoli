import ColorSwatch from "@/components/ColorSwatch";
import { Button } from "@/components/ui/button";
import type { GalleryPhoto } from "@/lib/catalog";
type Variant = { id:string; size:string|null; color:string|null; active:boolean; stock_quantity:number; image_id:string|null };
export default function VariantOptions({variants,selected,onSelect}:{variants:Variant[];selected:Variant|undefined;photos:GalleryPhoto[];onSelect:(id:string)=>void}){
 const active=variants.filter(v=>v.active);
 const colors=[...new Set(active.map(v=>v.color).filter((v):v is string=>!!v))];
 const group=active.filter(v=>v.color===selected?.color);
 const sizes=[...new Set(group.map(v=>v.size).filter((v):v is string=>!!v))];
 return <div className="space-y-5">
 {colors.length>0&&<fieldset><legend className="mb-2 text-sm font-semibold">Colour: {selected?.color}</legend><div className="flex flex-wrap gap-2">{colors.map(c=>{const matches=active.filter(v=>v.color===c);const next=matches.find(v=>v.size===selected?.size&&v.stock_quantity>0)??matches.find(v=>v.stock_quantity>0)??matches[0];return <div key={c} className="flex flex-col items-center"><ColorSwatch color={c} selected={selected?.color===c} onSelect={()=>{if(next)onSelect(next.id)}}/>{!matches.some(v=>v.stock_quantity>0)&&<span className="text-xs text-slate-500">Sold out</span>}</div>})}</div></fieldset>}
 {sizes.length>0&&<fieldset><legend className="mb-2 text-sm font-semibold">Size: {selected?.size}</legend><div className="flex flex-wrap gap-2">{sizes.map(s=>{const next=group.find(v=>v.size===s&&v.stock_quantity>0)??group.find(v=>v.size===s);return <Button key={s} type="button" variant={selected?.size===s?"default":"outline"} aria-pressed={selected?.size===s} disabled={!next||next.stock_quantity<=0} className="min-h-11 rounded-sm" onClick={()=>{if(next)onSelect(next.id)}}>{s}{!next?.stock_quantity?" · Sold out":""}</Button>})}</div></fieldset>}
 </div>
}
