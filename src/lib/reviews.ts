export type ImportedReview = { author_name: string; rating: number; body: string; country?: string | undefined };

/** Average (one decimal) and count of visible reviews. */
export function ratingSummary(reviews: { rating: number }[]) {
  if (!reviews.length) return { average: 0, count: 0 };
  const sum = reviews.reduce((s, r) => s + r.rating, 0);
  return { average: Math.round((sum / reviews.length) * 10) / 10, count: reviews.length };
}

/** Clean up scraped reviews: valid 1–5 rating, non-empty text, trimmed, max 20. */
export function cleanImportedReviews(raw: unknown): ImportedReview[] {
  if (!Array.isArray(raw)) return [];
  const out: ImportedReview[] = [];
  for (const r of raw as any[]) {
    const rating = Math.round(Number(r?.rating));
    const body = String(r?.body ?? "").trim().slice(0, 2000);
    if (!(rating >= 1 && rating <= 5) || !body) continue;
    out.push({
      author_name: String(r?.author_name ?? "").trim().slice(0, 60) || "Verified customer",
      rating,
      body,
      country: r?.country ? String(r.country).trim().slice(0, 40) : undefined,
    });
    if (out.length >= 20) break;
  }
  return out;
}
