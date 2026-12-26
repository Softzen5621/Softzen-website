# Softzen Nexus + Softzen product launcher refresh

## What changed
- Reworked the Products launcher into a centered, responsive, three-column product directory with a clear introductory banner, readable product names, descriptions, hover/focus states and consistent spacing.
- Preserved all ten product destinations and canonical Nexus routing.
- Applied a premium light theme to the Softzen Nexus marketing page: white/soft-grey surfaces, navy typography, blue/cyan accents, light dashboard and product UI mockups.
- Kept the existing Nexus sections and audience positioning for educators, teachers, coaches, mentors, creators, education entrepreneurs, solopreneurs, schools and institutes.
- Refined buttons, cards, feature previews, FAQ, security, architecture and CTA sections for marketing readability.

## Reference direction
The page structure is inspired by product-led storytelling patterns visible on AppX's public website: audience-specific messaging, branded platform positioning, monetisation/course capabilities, product experience showcases, app/security capabilities, FAQs and a demo CTA. No AppX copy, logo, testimonials, customer numbers or brand assets are copied.

## Important accuracy note
The product UI illustrations are conceptual marketing mockups. Confirm feature readiness and implementation scope before publishing claims about DRM, live streaming, native apps, payment integrations or other advanced capabilities.

## Routes
- `/softzen-nexus` canonical Nexus marketing page
- `/nexus/featured` alias
- `/products/softzen-nexus/features` alias
- All ten product cards remain available in the product launcher.

## Build
Run `npm ci` then `npm run build` from this project directory before deployment. Dependency installation did not complete within the available execution window, so a production build is not certified by this package.
