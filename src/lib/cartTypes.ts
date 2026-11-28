export type CartLine = { variantId: string; productId: string; slug: string; name: string; size: string | null; color: string | null; priceCents: number; currency: string; quantity: number; personalization?: string };

export const cartLineKey=(line:CartLine)=>JSON.stringify([line.variantId,line.personalization??""]);
