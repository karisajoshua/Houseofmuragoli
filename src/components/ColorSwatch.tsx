const palette: Record<string,string> = {pink:"#EFA8C3", "navy blue":"#172453", navy:"#172453", white:"#FFFFFF", black:"#202124", beige:"#D8C5AE", lavender:"#B6A3DB", red:"#C93838", "sky blue":"#87CEEB", blue:"#397AC4", green:"#43865A", gold:"#C49A3C", yellow:"#F5D45B", cream:"#FFF4DE", brown:"#795548", grey:"#929292", gray:"#929292", purple:"#8055A5", orange:"#E88B40", ivory:"#FFFFF0", mint:"#A8DFC5", burgundy:"#800020", khaki:"#B5A47A", teal:"#008080", peach:"#FFD0B5"};
export function colorValue(name:string){const key=name.trim().toLowerCase();return /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(key)?key:palette[key];}
export default function ColorSwatch({color,selected=false,onSelect}:{color:string;selected?:boolean;onSelect:()=>void}){
 const value=colorValue(color);
 return <button type="button" title={color} aria-label={color} aria-pressed={selected} onClick={onSelect} className={"inline-flex min-h-9 min-w-9 items-center justify-center rounded-full border p-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 "+(selected?"border-[#172453] ring-1 ring-[#172453]":"border-transparent hover:border-slate-400")}>{value?<span aria-hidden className="size-6 rounded-full border border-black/15" style={{backgroundColor:value}}/>:<span className="px-2 text-xs">{color}</span>}</button>
}

