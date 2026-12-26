# Softzen product demo and navigation fixes

## Product-aware Request Demo
- Request Demo and Talk To Sales use the active product's brand palette.
- Product pages preselect the corresponding product in the enquiry form.
- Nexus preselects SOFTZEN NEXUS™ and uses its ocean-blue / teal palette.
- The demo modal heading, focus rings and submit CTA inherit the active product colours.

## Navigation
- Company navigation now targets the actual home-page company section.
- Product Ecosystem and Industries links point to their home-page sections from product and company subpages.
- Nexus Platform and Who It's For links retain their Nexus-specific section targets.
- Product menu continues to open the product directory and product pages.
- Header menu and product launcher close when the route changes.
- Anchor sections have a sticky-header scroll offset.

## Page scroll position
- Added a shared ScrollToTop component.
- Every React Router pathname transition resets the viewport to the top.
- Fixes Careers and Life @ Softzen opening at the previous page's scroll position.

## Validation
Source edits are included. Run `npm ci` and `npm run build` locally to validate against your installed dependencies before deployment.
