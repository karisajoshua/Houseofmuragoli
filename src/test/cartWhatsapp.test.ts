import { describe, expect, it } from "vitest";
import { cartWhatsappOrder } from "@/lib/cartWhatsapp";
import type { CartLine } from "@/lib/cartTypes";
import { WHATSAPP } from "@/lib/heritage";

describe("manual cart checkout", () => {
  it("preserves variant choices and keeps different currencies separate", () => {
    const base: CartLine = { variantId: "v1", productId: "p1", slug: "tee", name: "Heritage Tee", size: "M", color: "Black", currency: "KES", priceCents: 150000, quantity: 2 };
    const url = new URL(cartWhatsappOrder([base, { ...base, variantId: "v2", currency: "USD", priceCents: 2000, quantity: 1 }]));
    const message = url.searchParams.get("text")!;
    expect(url.origin + url.pathname).toBe(`https://wa.me/${WHATSAPP}`);
    expect(message).toContain("2 × Heritage Tee (Black / M)");
    expect(message).toContain("3,000");
    expect(message).toContain("20.00");
    expect(message.match(/Item subtotal:/g)).toHaveLength(2);
    expect(message).toContain("before payment");
  });
});
