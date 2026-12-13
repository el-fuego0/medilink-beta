# MediLink — staged foundation rebuild

Static-first website for a medicine and healthcare product discovery/enquiry platform serving Benin City and surrounding areas in Edo State, Nigeria.

## Files
- `index.html` — main page and section structure.
- `styles.css` — responsive visual system and layouts.
- `app.js` — catalogue loading, search, category filters and WhatsApp enquiry links.
- `products.json` — 50 reference entries carried forward from the supplied prototype. Old price and stock claims were removed. The old OTC/POM classifications were deliberately excluded.
- `antibiotics.html`, `blood-pressure.html`, `brand-vs-generic.html` — three starter educational pages (kept in the project root for a flat GitHub upload).
- `robots.txt`, `sitemap.xml` — SEO starter files; replace `YOUR-PRODUCTION-DOMAIN` before launch.

## Run locally
Because the product directory is fetched as JSON, serve the folder using a local static server or deploy it to Cloudflare Pages. Opening `index.html` directly with a `file://` URL may block the JSON fetch.

## Important operating boundaries
This build does not process orders, payments, prescriptions or patient files. It does not verify stock, prices, authenticity, provider identity or product classification. Product enquiries open WhatsApp with a prefilled message; the user must review and send it. No message is sent automatically.

No EMDEX integration, Google search API, database, account system, provider network or live inventory is included. No licence, PCN approval or e-pharmacy status is claimed. Obtain written regulatory guidance before enabling any workflow that could facilitate online medicine supply. Confirm the legal classification of every medicine before displaying a dispensing category or giving supply-related guidance.

## Before production
1. Replace `YOUR-PRODUCTION-DOMAIN` in `robots.txt` and `sitemap.xml`.
2. Add the production canonical URL and Open Graph image.
3. Review every product name, ingredient, strength, dosage form, description and source against authoritative records.
4. Remove entries that cannot be validated; add provenance and review dates to the dataset.
5. Have qualified Nigerian pharmacy/regulatory counsel or PCN confirm the permitted scope of the service model.
6. Review privacy notice, contact ownership, complaint handling, accessibility and security.
7. Test on real Android devices and verify WhatsApp contact ownership before public launch.
