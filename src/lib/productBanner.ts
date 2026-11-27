import { z } from "zod";
const section = z.object({ text: z.string().trim().max(24), text_color: z.string().regex(/^#[0-9a-f]{6}$/i), bg_color: z.string().regex(/^#[0-9a-f]{6}$/i) });
export const productBannerSchema = z.object({ enabled: z.boolean(), left: section, right: section });
export type ProductBannerData = z.infer<typeof productBannerSchema>;
export const emptyProductBanner: ProductBannerData = { enabled: false, left: { text: "", text_color: "#FFFFFF", bg_color: "#C45F75" }, right: { text: "", text_color: "#C45F75", bg_color: "#FFFFFF" } };
export function parseProductBanner(raw: unknown) {
  const r = productBannerSchema.safeParse(raw);
  return r.success && r.data.enabled && (r.data.left.text || r.data.right.text) ? r.data : null;
}