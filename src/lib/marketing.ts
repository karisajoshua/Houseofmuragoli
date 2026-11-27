export const DYNAMIC_PLACEMENTS = {
  homepage_full_width: { label: "Homepage full width", w: 1920, h: 600 },
  category_promotion: { label: "Category promotion", w: 1600, h: 400 },
  featured_products_banner: { label: "Featured products banner", w: 1600, h: 400 },
  flash_sale_banner: { label: "Flash sale banner", w: 1600, h: 400 },
  homepage_secondary: { label: "Homepage secondary", w: 1600, h: 400 },
} as const;
export type DynamicPlacement = keyof typeof DYNAMIC_PLACEMENTS;

export const PROMO_PLACEMENTS = {
  featured_brands: { label: "Featured brands", description: "Small logo grid below the hero.", w: 400, h: 200 },
  featured_products: { label: "Featured products", description: "Large product cards under Featured brands.", w: 800, h: 800 },
} as const;
export type PromoPlacement = keyof typeof PROMO_PLACEMENTS;

type Scheduled = { is_active: boolean; starts_at: string | null; ends_at: string | null };
/** A banner is shown only when active and inside its optional start/end window. */
export function isLive(b: Scheduled, now = Date.now()) {
  if (!b.is_active) return false;
  if (b.starts_at && Date.parse(b.starts_at) > now) return false;
  if (b.ends_at && Date.parse(b.ends_at) <= now) return false;
  return true;
}

/** Only allow internal links starting with a single slash. */
export const safeLink = (url: string | null | undefined) => (url && /^\/(?!\/)[^\\\u0000-\u0020]*$/.test(url) ? url : "/shop");

