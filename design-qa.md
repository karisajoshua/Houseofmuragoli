# House of Mulagoli reference implementation

final result: blocked

Source visual truth: `/workspace/scratch/5ba71fee300e/reference/House of Mulagoli Heritage Collection.png` (1024 × 1536 pixels; private reference supplied separately and not included in the public source change).
Implementation screenshot: unavailable; the cloud browser returns "Site Unavailable" for the supported preview URL. The preview app itself returned HTTP 200 after allowing its host, but the browser connection remained unavailable. No visual match is claimed.

Viewport: source desktop width 1024px; browser started at 1363 × 936. Same-width capture, density normalization, full-view comparison, focused comparison and mobile inspection could not be completed.
State: homepage, default content, disconnected local backend used only for compilation and attempted visual QA. The temporary backend shim is ignored locally and is not part of this change.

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

- `npm test`: passed, 2 test files / 6 tests covering cart storage, tee totals and WhatsApp order formatting.
- `git diff --check`: passed.
- Baseline `npm run build`, before visual edits: failed because `src/integrations/supabase/client` and three inherited children's hero asset modules were missing.
- The new local photographs remove the inherited missing hero imports.
- `npx vite build` succeeds only with the temporary, disconnected, locally ignored Supabase shim. This is not a production build pass.
- Production build remains blocked by absent Supabase client/types. Type checking also exposes pre-existing missing account/admin/checkout routes and issues in the product, shop and custom-order routes. No unrelated backend or route reconstruction is included in this visual change.
- Primary browser interactions: not verified, blocked by browser preview access.
- Console errors: not verified, blocked by browser preview access.

## Required follow-up

Restore this project's independent Supabase source/configuration, resolve the existing build gaps, open the preview at 1024px and mobile widths, and compare full-page and focused hero/navigation/card captures against the saved reference. Fix any visible P0/P1/P2 differences and repeat the comparison before marking this implementation verified or deploying it.
