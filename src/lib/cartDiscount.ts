import type {CartLine} from "./cartTypes";
export function cartDiscount(items:CartLine[]){const tees=items.filter(i=>i.currency==="KES"&&i.priceCents===150000&&/\b(?:tee|tees|t[ -]?shirt|t[ -]?shirts)\b/i.test(i.name));const count=tees.reduce((n,i)=>n+i.quantity,0);return count>=3?Math.round(tees.reduce((n,i)=>n+i.priceCents*i.quantity,0)*0.05):0;}
