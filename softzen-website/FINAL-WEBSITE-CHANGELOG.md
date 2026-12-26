# Softzen Technology — final website refinement

## Included
- Refined responsive corporate and product headers with cleaner spacing and navigation hierarchy.
- Products launcher repositioned as a distinct navigation control and redesigned as a 10-product mega menu.
- Direct product routes preserved for all product feature pages; Softzen Nexus keeps its dedicated learning-cloud landing page.
- Product-aware header and footer theme classes preserved for product detail pages.
- Request Demo modal redesigned with premium light UI, responsive two-column fields, contact consent note and automatic product preselection when opened from a product page.
- Footer improved with product-specific brand naming/descriptions, functional email links, and Privacy, Terms, Refund and Security policy navigation.
- Terms of Service rewritten in plain language with service-scope, support-only, customer-data, third-party, subscription, disclaimer and lawful-liability provisions.
- Privacy Policy rewritten to avoid unsupported security promises and to explain customer/institution responsibilities and data handling.
- New Refund & Cancellation Policy page and route added.

## Legal drafting note
The refund policy states a general no-refund position for activated subscriptions, used credits/usage, completed work and elapsed subscription periods, subject to mandatory law and written agreements. Terms do not claim to eliminate all responsibility or statutory consumer rights. The Consumer Protection Act, 2019 recognises unfair contract and service-deficiency concepts; legal wording should be reviewed by an Indian lawyer before production use.

## Routes
- `/`
- `/softzen-nexus`
- `/:short/featured` for product feature pages (e.g. `/atlas/featured`)
- `/products/:slug/features`
- `/privacy-policy`
- `/terms-of-service`
- `/refund-policy`
- `/security`

## Build
This source ZIP does not include `node_modules`. Run `npm ci` followed by `npm run build` in the extracted project. The build was not verified in this environment because the Vite executable was unavailable/permission-restricted.
