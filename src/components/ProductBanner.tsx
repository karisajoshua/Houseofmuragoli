import type { CSSProperties } from "react";
import { parseProductBanner } from "@/lib/productBanner";
export default function ProductBanner({ banner }: { banner: unknown }) {
  const b = parseProductBanner(banner);
  if (!b) return null;
  return <div aria-label="Product banner" className="flex w-full overflow-hidden">{[b.left, b.right].filter((s) => s.text).map((s, i) => <span key={i} style={{ "--product-banner-bg": s.bg_color, "--product-banner-text": s.text_color } as CSSProperties} className="min-w-0 flex-1 break-words bg-[var(--product-banner-bg)] px-2 py-2 text-center text-xs font-bold text-[var(--product-banner-text)]">{s.text}</span>)}</div>;
}