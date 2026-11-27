export const HOUSES = ["Avakizungu","Avakirima","Avamavi","Avasaali"] as const;
export const TEE_PRICE_KES = 1500;
export const WHATSAPP = "254708104701";
export const CONTACT_EMAIL = "houseofmulogoli@gmail.com";
export function teeTotal(quantity: number) { if (!Number.isSafeInteger(quantity) || quantity < 1) throw new Error("Invalid quantity"); const subtotal = quantity * TEE_PRICE_KES; return { subtotal, discount: quantity >= 3 ? subtotal * 0.05 : 0, total: quantity >= 3 ? subtotal * 0.95 : subtotal }; }
export function whatsappOrder(order: {house: typeof HOUSES[number]; subclan: string; town: string; colour: string; size: string; quantity: number; notes?: string}) { const total = teeTotal(order.quantity); return "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(["Hello House of Mulogoli, I would like to order a heritage tee.", "House: "+order.house,"Subclan: "+order.subclan,"Home town/name: "+order.town,"Colour: "+order.colour,"Size: "+order.size,"Quantity: "+order.quantity,"Estimated total before delivery: KES "+total.total,"Notes: "+(order.notes ?? "")].join("\n")); }
