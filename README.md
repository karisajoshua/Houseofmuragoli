# House of Mulogoli

**Wear Your Roots.**

A premium African heritage apparel e-commerce platform celebrating Maragoli identity, culture and pride in Kenya and across the diaspora.

## Vision
Combine contemporary fashion, cultural storytelling and a refined shopping experience. The approved homepage concept uses ivory, obsidian, antique gold and forest green, editorial photography, elegant serif typography and restrained decorative patterns.

## Planned storefront
- Home, four ancestral houses, Our Roots, About and Custom Orders.
- Product variants, colour swatches, search, filters, wishlist, cart, checkout and customer accounts.
- Admin dashboard for products, inventory, orders and editable homepage content.

## Technical direction
React, TypeScript, Tailwind CSS, Supabase and Vercel are proposed. Reuse suitable existing commerce functionality after reviewing its source, but maintain independent credentials, databases, storage and customer data. Payment and shipping providers are pending confirmation.

## Assets
Upload brand and website imagery under [`public/images/`](public/images/README.md). Store approved design references under `docs/design/`. Never commit secrets or private customer information. Product imagery can later be managed through the independent admin dashboard and storage.

## Status
The React/TanStack storefront builds for Vercel and supports the existing personalised heritage order form and manual WhatsApp ordering. The catalogue and saved marketing content use this store’s own Supabase project when configured. Without backend settings, the homepage uses its default content and the catalogue directs visitors to personalised orders. Product concept images are previews, not confirmed stock. Customer account pages are implemented; admin and online payment processing remain future work.

## Brand naming
Use **House of Mulogoli** in customer-facing content. The existing repository slug is `Houseofmuragoli`.

## Development and deployment

Use Node.js 24, then run:

```sh
npm ci
npm run build
npm test
npm run dev
```

The build retains strict TypeScript checks and emits Vercel Build Output API files under `.vercel/output/` through Nitro's `vercel` preset. The committed npm lockfile makes clean installs reproducible.

For an independent catalogue, copy `.env.example` to `.env` and set `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` (or the legacy public `VITE_SUPABASE_ANON_KEY`). Configure the same public values on Vercel and redeploy. Never use another store's project, customer data, or a service-role/secret key. The checked-in database types describe the schema expected by the reused catalogue components; they do not create tables or connect to another database. No migration is performed by this application build.

The existing four-house form keeps its KES 1,500 tee price and 5% discount for three or more tees. Cart checkout sends an enquiry to WhatsApp for confirmation; it does not charge a customer, create a paid order, or clear their bag automatically.
