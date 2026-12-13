# Gemini handoff — continue from this build, do not recreate it

This ZIP is the current Stage 1–5 frontend foundation. Read all files before changing anything. The current product owner is building MediLink as a local healthcare product discovery and enquiry platform, not as an independently operated online pharmacy.

## What has already been corrected
- Replaced the incorrect `MedCare NG` / `Licensed Online Pharmacy` identity with **MediLink — Healthcare discovery**.
- Removed claims of PCN compliance, NAFDAC-verified stock, guaranteed genuineness, cold-chain, nationwide delivery, pharmacist order queue, public prices, stock status, cart and checkout.
- Removed the misleading prescription upload form and public product-admin uploader. Do not reintroduce them as fake/demo workflows.
- Removed the old OTC/POM classification from the JSON catalogue because the previous labels were not validated. Do not infer or re-add classifications without authoritative review.
- Carried forward 50 product reference entries in `products.json`; these are not verified product availability or a verified medicine database.
- Rebuilt the interface as a responsive, mobile-first directory with category tiles, category filters, name/ingredient search and an explicit browse-all action.
- **The initial view does not dump all 50 products onto the screen.** The visitor sees category tiles first; a category click or search reveals matching entries.
- Product cards have enquiry links that open WhatsApp with the product name and ingredient prefilled. The user must press Send; no message is sent automatically.
- Added a pharmacist access pathway via WhatsApp, without pretending a consultation has been received or that a staffed queue exists.
- Added three starter educational pages (`antibiotics.html`, `blood-pressure.html`, `brand-vs-generic.html`) and basic SEO metadata/schema/sitemap/robots scaffolding. All files are in the project root; no nested folders.

## Critical business-model constraints
MediLink currently has no confirmed independent pharmacy premises, inventory, stock ownership, fulfilment operation, delivery fleet, licensed e-pharmacy status, provider network, payment gateway or live supplier integration. Do not write copy implying any of these exist. Service area is Benin City and surrounding areas in Edo State; do not claim nationwide coverage or invent an address.

The WhatsApp number currently configured is `2349019569561` (display number 0901 956 9561). Confirm it is still the intended public contact before launch.

## What Gemini should do next
1. **Audit the whole ZIP before editing.** All files are intentionally in one flat project folder (no subfolders). Keep HTML, CSS, JS and JSON as separate files. Do not create nested folders, collapse everything into one HTML file or omit CSS/JS from the handoff. Preserve the flat structure in every future ZIP.
2. Run functional checks: load JSON, search brand/generic/ingredient, category selection, category chips, sort, no-results state, mobile layout, keyboard focus, all links, WhatsApp message encoding.
3. Improve the product data model: add dosage form, strength, manufacturer and data-source/provenance/review-date fields only where verified. Do not make up missing data. Remove unsafe/incorrect claims from descriptions.
4. Add dedicated category landing pages only if useful and populated with validated content. Avoid dozens of thin SEO pages.
5. Expand pharmacist service information: scope of help, response expectations only if operationally confirmed, privacy warning not to send sensitive medical records through an unsecured channel, emergency referral and clear professional boundaries.
6. Add a transparent privacy notice and terms/contact information once the actual operator and data handling are confirmed. Do not claim NDPC compliance without an actual review.
7. Complete SEO after the real domain is known: canonical URL, sitemap, robots, Open Graph image, Search Console setup and valid structured data. Replace the `YOUR-PRODUCTION-DOMAIN` placeholders.
8. Regulatory: prepare a list of proposed user journeys and get written PCN guidance on whether search, enquiry, referral or supply facilitation would make the service an Electronic Pharmacy Aggregator or otherwise regulated. Do not declare MediLink PCN-approved or exempt based on assumptions.
9. Keep EMDEX/API and Google/PSE integration out of scope until pricing, terms, access and legal permissions are confirmed.

## Stage status (honest)
- Stage 1 — foundation/identity and unsupported claims corrected in this frontend.
- Stage 2 — local discovery engine implemented with a 50-entry reference catalogue, search and categories. Catalogue verification and expansion remain.
- Stage 3 — basic customer/pharmacist contact pathways work through WhatsApp links. No backend messaging, prescription intake or live consultation queue.
- Stage 4 — SEO scaffolding and starter content exist. Production domain setup, Search Console, content review and SEO validation remain.
- Stage 5 — compliance safeguards and boundaries are reflected in the copy and handoff. This is **not** a legal review, licence, PCN approval or launch clearance.

Do not tell the owner that a feature works unless you have actually tested it. If changing files, preserve this separation and return the complete updated ZIP with a changelog and exact test results.
