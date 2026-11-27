import type {CartLine} from "./cartTypes";

/** Treat saved browser data as untrusted; preserve well-formed existing bags. */
export function sanitizeCart(saved: unknown): CartLine[] {
  if(!Array.isArray(saved))return [];
  const lines=new Map<string,CartLine>();
  for(const item of saved){
    if(!item||typeof item!=="object")continue;
    const {variantId,productId,slug,name,size,color,priceCents,currency,quantity}=item;
    if(![variantId,productId,slug,name].every(x=>typeof x==="string"&&x.length>0))continue;
    if(![size,color].every(x=>x===null||typeof x==="string"))continue;
    if(typeof currency!=="string"||!/^[A-Z]{3}$/.test(currency))continue;
    if(!Number.isSafeInteger(priceCents)||priceCents<0||!Number.isSafeInteger(quantity)||quantity<1)continue;
    const existing=lines.get(variantId);
    lines.set(variantId,{variantId,productId,slug,name,size,color,priceCents,currency,quantity:Math.min(99,quantity+(existing?.quantity??0))});
  }
  return [...lines.values()];
}
