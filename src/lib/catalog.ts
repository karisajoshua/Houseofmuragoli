export type VariantPrice = { price_cents: number; currency: string; active: boolean };
export type ImageRef = { storage_path: string; sort_order: number };
export type GalleryPhoto = ImageRef & { id: string; variant_id?: string | null };
type GalleryVariant = { id: string; color: string | null; image_id: string | null };
// Heritage storefront: same-colour variant photos first, then shared photos, then all as fallback.
export function variantGallery<T extends GalleryPhoto>(photos: T[], variants: GalleryVariant[], selected: GalleryVariant | undefined): T[] {
  const ordered = [...photos].sort((a,b) => a.sort_order-b.sort_order);
  const matching = variants.filter(v => selected?.color ? v.color === selected.color : v.id === selected?.id);
  const ids = new Set(matching.map(v => v.id));
  const specific = ordered.filter(p => p.variant_id && ids.has(p.variant_id));
  const legacy = matching.flatMap(v => ordered.filter(p => p.id === v.image_id));
  const shared = ordered.filter(p => !p.variant_id);
  const result = [...specific, ...legacy, ...shared];
  const seen = new Set<string>();
  return (result.length ? result : ordered).filter(p => {
    if (seen.has(p.storage_path)) return false;
    seen.add(p.storage_path); return true;
  });
}

type ShoppingVariant = { active: boolean; stock_quantity: number; size: string | null; color: string | null };
export function chooseVariantOption<T extends ShoppingVariant>(variants: T[], current: T | undefined, option: "size" | "color", value: string | null) {
  const other = option === "size" ? "color" : "size";
  const matches = variants.filter(v => v.active && v[option] === value);
  return matches.find(v => v[other] === current?.[other] && v.stock_quantity > 0)
    ?? matches.find(v => v.stock_quantity > 0)
    ?? matches.find(v => v[other] === current?.[other])
    ?? matches[0];
}

export function defaultPurchasableVariant<T extends { active: boolean; stock_quantity: number }>(variants: T[]) {
  return variants.find((v) => v.active && v.stock_quantity > 0) ?? variants.find((v) => v.active);
}

export function cheapestActive(vs: VariantPrice[] | null | undefined) {
  return (vs || []).filter((v) => v.active).sort((a, b) => a.price_cents - b.price_cents)[0];
}
export function firstImage(imgs: ImageRef[] | null | undefined) {
  return [...(imgs || [])].sort((a, b) => a.sort_order - b.sort_order)[0]?.storage_path ?? null;
}
