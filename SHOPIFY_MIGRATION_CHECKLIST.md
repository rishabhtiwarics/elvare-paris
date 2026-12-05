# Shopify Theme Migration Checklist — Elvare Paris

## Source audit (completed before implementation)
- [x] Confirm project type and build: static HTML/CSS/JavaScript storefront; no React/Vite dependencies; Node scripts build and verify the static site.
- [x] Inventory all ten HTML routes, titles, page sections, links, forms, and shared chrome.
- [x] Inventory shared announcement bar, sticky header, mobile navigation drawer, cart drawer, footer, logos, payment/social icons, and account/concierge navigation.
- [x] Inventory all page-specific layouts: home editorial sections/video, shop grid/filters/sort, product detail/gallery/variants/accordions/related products, cart/upsells, about/founders, contact, distributor application/FAQ, privacy, terms, and custom 404.
- [x] Review all local assets: 9,383-line stylesheet; 1,848-line JavaScript; Unbounded WOFF2 font family; image, video, and favicon files; responsive image sets.
- [x] Identify the existing responsive breakpoints (739/740, 768, 860, 960, 1024, 1080, and 1200px), carousel autoplay, video/audio behavior, drawer state, filters/sort, legal/distributor scrollspy, and FAQ exclusivity.
- [x] Identify mocked behaviors: hardcoded product registry/prices/variants; localStorage cart and promo/gift note; simulated checkout; simulated contact, newsletter, and distributor submission.
- [x] Confirm no existing customer login, registration, recovery, account, profile, or order-history implementation.
- [x] Record deployment/store constraints: New Customer Accounts selected; catalog products will be created in Shopify; no Shopify credentials, Admin data, or theme runtime are available in this repository.

## Page migration
| Existing route | Shopify destination | Preserve source UI | Shopify integration | Status |
| --- | --- | --- | --- | --- |
| `index.html` | `templates/index.json` + `main-home` | Hero, product features, film/audio, signup, shared footer | Shopify products/collection, customer signup, native cart | Implemented; live preview pending |
| `shop.html` | `templates/collection.json` + `main-collection` | Collection hero, filters/sort, product cards | Shopify collection, availability, filtering and sorting | Implemented; live preview pending |
| `product-details.html?id=...` | `templates/product.json` + `main-product` | Gallery, product details/notes, variants, accordions, related products | Shopify product/variant/inventory/prices, add-to-cart and structured data | Implemented; live preview pending |
| `cart.html` | `templates/cart.json` + cart sections | Cart rows, empty state, progress, gift note, promo, upsells | Shopify cart updates/removal, discount route and checkout | Implemented; live preview pending |
| `about.html` | `templates/page.about.json` + `main-about` | About hero, metrics, founder/story content | Shopify page route | Implemented; live preview pending |
| `contact.html` | `templates/page.contact.json` + `main-contact` | Concierge panel, contact form, FAQ | Shopify contact form submission | Implemented; live preview pending |
| `become-a-distributor.html` | `templates/page.become-a-distributor.json` + `main-distributor` | B2B content, portfolio, FAQ, form | Shopify contact form submission with named fields | Implemented; live preview pending |
| `privacy-policy.html` | `templates/page.privacy-policy.json` + `main-privacy-policy` | Existing policy document and jump navigation | Shopify page route | Implemented; live preview pending |
| `terms.html` | `templates/page.terms.json` + `main-terms` | Existing terms sections and jump navigation | Shopify page route | Implemented; live preview pending |
| `404.html` | `templates/404.json` + `main-404` | Existing bespoke 404 UI | Shopify 404 route | Implemented; live preview pending |
| Shopify search | `templates/search.json` + `main-search` | Product search form and results | Shopify product search | Implemented; live preview pending |

## Shared components, functionality, and QA
- [x] OS 2.0 Liquid layout, JSON templates, reusable header/footer/product-card/cart snippets and page sections.
- [x] Preserve source CSS, typography, images, fonts, video, sizing, breakpoints, and interactions; convert local asset paths for Shopify.
- [x] Replace internal `.html` links with Shopify routes and menu settings; enable search/account/cart navigation.
- [x] Replace fake/localStorage cart with Shopify cart forms and AJAX cart endpoints; checkout uses Shopify routes.
- [x] Use dynamic Shopify product/collection data; no mock products, prices, variants, inventory, or fabricated reviews.
- [x] New Customer Accounts: theme uses Shopify account routes. Login, registration, password recovery/reset, profile, and order history are hosted by Shopify and configured in Admin, not theme-rendered pages.
- [x] Replace JavaScript success simulations with Shopify-backed newsletter, contact, and distributor forms; preserve validation and feedback.
- [x] Add SEO title/description, canonical URL, social metadata, and Shopify product structured data.
- [x] Verify theme file structure, Liquid syntax, schema validity, asset references, template settings, and JavaScript syntax locally.
- [ ] Validate account, form delivery, product, cart, discount, checkout, and accessibility behavior in a Shopify theme preview.
- [ ] Compare all migrated routes against source at desktop/tablet/mobile widths and document any Shopify-only differences.

## Shopify Admin prerequisites / unresolved data
- [ ] Create and publish five Shopify products corresponding to Scarlet Secret, Wild Soul, Noble Vice, Musk Privé, and The Parisian Coffret; configure handles, images, copy, prices, compare-at prices, and volume variants to match the current catalog.
- [ ] Create the fragrance collection used by the home and shop pages; confirm its handle and product ordering.
- [ ] Configure collection filter facets in Shopify Search & Discovery.
- [ ] Configure New Customer Accounts, customer account navigation, and account URL in Shopify Admin.
- [ ] Configure payment providers, shipping rates/free-shipping threshold, taxes, and applicable discount codes in Shopify Admin; theme cannot determine or activate these.
- [ ] Configure customer marketing consent/marketing settings and concierge/distributor notification destination.
- [ ] Populate Shopify page/policy content and SEO metadata; confirm whether existing legal text should remain verbatim or Shopify policy text should be authoritative.
- [ ] Upload product-specific editorial copy/notes/ratings to Shopify product metafields (or approve a content mapping) if these details must remain product-dynamic in the PDP.

## Final status
Theme implementation is complete. `shopify theme check`, local JSON/schema/asset checks, JavaScript syntax validation, the existing static-site verification, and the static production build pass. Shopify Admin configuration and preview testing remain required for live Liquid rendering, account mode, catalog data, forms, checkout, and visual fidelity; this repository has no connected store or catalog.
