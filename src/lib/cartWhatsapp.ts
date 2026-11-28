import type { CartLine } from "./cartTypes";
import { WHATSAPP } from "./heritage";
import { money } from "./money";

export function cartWhatsappOrder(items: CartLine[]) {
  const totals = new Map<string, number>();
  const lines = items.map(item => {
    totals.set(item.currency, (totals.get(item.currency) ?? 0) + item.priceCents * item.quantity);
    const variant = [item.color, item.size].filter(Boolean).join(" / ");
    return `${item.quantity} × ${item.name}${variant ? ` (${variant})` : ""} — ${money(item.priceCents * item.quantity, item.currency)}`;
  });
  const message = [
    "Hello House of Mulagoli, I would like to enquire about this order:",
    ...lines,
    ...[...totals].map(([currency, total]) => `Item subtotal: ${money(total, currency)}`),
    "Please confirm availability, any applicable discounts, delivery and the final total before payment.",
  ].join("\n");
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
}
