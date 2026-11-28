# House of Mulagoli reference implementation

final result: blocked

Source visual truth: `/workspace/scratch/5ba71fee300e/reference/House of Mulagoli Heritage Collection.png` (1024 × 1536 pixels; private reference supplied separately and not included in the public source change).
Implementation screenshot: unavailable; the cloud browser returns "Site Unavailable" for the supported preview URL. The preview app itself returned HTTP 200 after allowing its host, but the browser connection remained unavailable. No visual match is claimed.

Viewport: source desktop width 1024px; browser started at 1363 × 936. Same-width capture, density normalization, full-view comparison, focused comparison and mobile inspection could not be completed.
State of the original visual review: homepage with default content. Browser visual comparison remains incomplete. The current production build uses the real optional Supabase integration with no mock backend.

## Changes prepared

- Typography: Georgia display headings, restrained Arial UI text, editorial hero hierarchy and two-line headline.
- Spacing/layout: compact announcement and navigation bars, full-width campaign hero, four collection tiles, four-column arrivals area, split heritage panel, three service benefits and dark footer. Responsive two-column card grids and retained mobile navigation are implemented but not visually verified.
- Colors: cream, obsidian, antique gold and forest green replace the inherited children's-store palette.
- Images: individual generated campaign, category and product concept photographs. The reference's supplied mark, decorative border and landscape are extracted as separate assets; the page is rendered as HTML/CSS, not a full-page screenshot.
- Content: House of Mulagoli reference copy replaces the default children's-store content. No unverified product prices, stock, secure-payment or worldwide-delivery promises are introduced.

## Preserved behavior

Cart provider, cart storage, product cards and variant selection, product pricing, heritage order form, four houses, KES 1,500 standard tee rule, 5% quantity discount and prefilled WhatsApp ordering modules are unchanged. Existing homepage content loading, overrides, campaign banners, reduced-motion behavior, slideshow pause controls, navigation/search state and Escape dismissal remain in place. The new arrivals area reuses the existing ProductCard and query selection; when no active products are returned, it shows clearly labeled design previews linking to the catalogue. Existing account/help/checkout destinations are retained; several route implementations were already absent from this repository.

The reference's wishlist icon and newsletter submission are not added because this repository does not implement those features. The footer retains a working contact destination rather than presenting an unsupported subscription form. Preview product cards do not imply that unverified mockup products are available for purchase.

## Validation and blockers

- Current `npm test`: passed, 5 test files / 11 tests, including public client configuration, disconnected homepage behavior, currency-safe WhatsApp cart enquiries, existing cart storage and heritage pricing rules.
- Built Vercel function: 10 route checks passed with no backend credentials; homepage, catalogue, search, heritage form, roots, contact, checkout, cart and about returned HTTP 200; an unknown product returned the expected HTTP 404.
- `git diff --check`: passed.
- Baseline `npm run build`, before visual edits: failed because `src/integrations/supabase/client` and three inherited children's hero asset modules were missing.
- The new local photographs remove the inherited missing hero imports.
- Current `npm run build`: passed, including strict TypeScript checks and Vercel server/static output, without backend credentials or a mock backend.
- Build repair: checked-in independent Supabase client/schema types, guarded disconnected data access, corrected custom-order types, and restored the missing manual WhatsApp checkout route. Existing client form pricing and cart calculations are retained. Account/admin screens remain outside this build repair.
- Primary browser interactions: not verified, blocked by browser preview access.
- Console errors: not verified, blocked by browser preview access.

## Required follow-up

Configure this store’s independent backend when a live catalogue is needed. Complete the remaining visual review at 1024px and mobile widths, comparing full-page and focused hero/navigation/card captures against the saved reference. Fix any visible P0/P1/P2 differences and repeat the comparison before marking this implementation verified or deploying it.
