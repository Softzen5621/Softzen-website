# Softzen product directory update

## Product navigation
The website header now has a compact Products launcher inspired by an app-grid menu. It lists all ten entries from `src/data/products.js` and opens the corresponding feature page.

## Product URLs
- `/one/featured`
- `/atlas/featured`
- `/quantum/featured`
- `/orbit/featured`
- `/pulse/featured`
- `/nexus/featured`
- `/vertex/featured`
- `/sentinel/featured`
- `/forge/featured`
- `/vector/featured`

The generic route `/products/:slug/features` is also supported for the canonical `softzen-*` slugs, e.g. `/products/softzen-nexus/features`.

## Shared implementation
- `src/data/products.js`: central product catalogue and page content.
- `src/pages/ProductDetail.jsx`: reusable product feature page.
- `src/styles/productDetail.css`: responsive product page styling.
- `src/components/Navbar.jsx`: product launcher menu.
- `src/components/ProductEcosystem.jsx`: product-card links.
- `src/components/Footer.jsx`: product directory links.

The product interface preview is illustrative, not a screenshot of a live production dashboard. Capability descriptions are product positioning copy; confirm actual availability, integrations and plan entitlements before publishing specific commitments.

## Build
Run `npm ci` and `npm run build` from this directory before deployment. Dependency installation could not be completed in this execution environment, so a successful production build has not been verified.
