# Elvare Paris Shopify Theme

This directory contains the Shopify Online Store 2.0 theme. It preserves the existing storefront assets and styling while routing catalog, cart, search, contact, and account functions through Shopify. The original static website and its build remain unchanged.

## Preview and upload

Use Shopify CLI with an authenticated development store:

```sh
shopify theme dev --path ./shopify-theme
```

After configuring and testing a draft theme, upload it with:

```sh
shopify theme push --path ./shopify-theme
```

Do not publish the theme until the store setup and preview checks below are complete.

## Required Shopify setup

1. **Catalog:** Create and publish products to the Online Store sales channel with these handles: `wild-soul`, `scarlet-secret`, `noble-vice`, `musk-prive`, and `discovery-set`. Add the production images, descriptions, prices, compare-at prices, variants, and inventory. The theme uses Shopify product data; there are no mock products or cart records.
2. **Collection:** Set the home section's Featured collection in the Theme Editor. The initial template selects Shopify's `all` collection. Configure the shop collection and sorting in Shopify Admin, and configure storefront filter facets with Shopify Search & Discovery.
3. **Pages:** Create pages with handles `about`, `contact`, `become-a-distributor`, `privacy-policy`, and `terms`; assign the corresponding `page.*` templates included here. The About, contact, distributor, and legal sections preserve the source markup. Review the legal text for accuracy before launch.
4. **Navigation:** Configure the `main-menu` navigation menu and assign it to the theme's Header section. Confirm all menu URLs point to the intended Shopify pages and collections.
5. **Customer accounts:** Enable **New Customer Accounts** in Shopify Admin. The theme links to Shopify's hosted account route; login, registration, recovery, profile, and order history are hosted by Shopify and are not recreated as theme pages.
6. **Commerce:** Configure payment providers, taxes, shipping zones/rates, inventory policies, and checkout. Set the theme's free-shipping threshold in Theme settings. Create and test any discount code advertised by the storefront.
7. **Forms and marketing:** Configure Shopify customer email marketing consent/double opt-in and the store contact notification address. Test the concierge and distributor contact forms and newsletter signup with real submissions.
8. **Optional product metafields:** Define `custom.badge`, `custom.product_subtitle`, `custom.notes_top`, `custom.notes_heart`, and `custom.notes_base` if those dynamic details are needed on product cards and product pages.

## Theme structure

- `layout/`, `templates/`, `sections/`, `snippets/`, `assets/`, `config/`, and `locales/` follow the OS 2.0 theme structure.
- `assets/theme.css.liquid` is the source stylesheet with local font and image URLs rewritten for Shopify assets. `assets/theme.js` handles the cart drawer, AJAX cart actions, product variants/gallery, navigation, and storefront interactions.
- Account and checkout surfaces are Shopify-hosted. Their appearance and behavior cannot be validated or completely controlled from this theme repository.

## Validation boundary

Repository checks can verify file structure, JSON/schema validity, JavaScript syntax, links, and the unchanged static build. A Shopify theme preview is still required to validate Liquid rendering, product handles/data, account configuration, contact delivery, cart behavior, discounts, checkout, and visual fidelity at desktop and mobile breakpoints.
