import type { CartLine } from "./cartTypes";
import { WHATSAPP } from "./heritage";
import {cartDiscount} from "./cartDiscount";
import { money } from "./money";

export function cartWhatsappOrder(items: CartLine[]) {
  const totals = new Map<string, number>();
  const lines = items.map(item => {
    totals.set(item.currency, (totals.get(item.currency) ?? 0) + item.priceCents * item.quantity);
    const variant = [item.color, item.size].filter(Boolean).join(" / ");
    return `${item.quantity} × ${item.name}${variant ? ` (${variant})` : ""}${item.personalization?` [Personalization: ${item.personalization}]`:""} — ${money(item.priceCents * item.quantity, item.currency)}`;
  });
  const discount=cartDiscount(items);
  const message = [
    "Hello House of Mulogoli, I would like to enquire about this order:",
    ...lines,
    ...[...totals].map(([currency, total]) => `Item subtotal: ${money(total, currency)}`),
    ...(discount>0?[`5% tee discount: ${money(discount,"KES")}`,`Estimated KES total before delivery: ${money((totals.get("KES")??0)-discount,"KES")}`]:[]),
    "Please confirm availability, any applicable discounts, delivery and the final total before payment.",
  ].join("\n");
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
}
