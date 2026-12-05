# Elvare Paris — Haute Parfumerie Official Storefront

Static luxury storefront for **Elvare Paris**. The original pages remain at the repository root; the Shopify Online Store 2.0 theme is maintained separately in [`shopify-theme/`](./shopify-theme/).

## Production Build & Local Preview

Requires **Node.js 18+** (zero external npm dependencies needed).

```bash
# 1. Run production build + full link/CSS/JS verification (outputs ./dist)
npm run build

# 2. Preview the built ./dist site locally at http://localhost:4173
npm run preview

# 3. Verify links, assets, CSS & JS without rebuilding
npm run verify
```

## Deploying Live

- **Netlify**: Auto-configured via `netlify.toml` (`npm run build` -> `dist/`).
- **Vercel**: Auto-configured via `vercel.json` (`npm run build` -> `dist/`).
- **cPanel / Hostinger / S3 / Static Hosting**: Run `npm run build` and upload the contents of the `dist/` folder directly to `public_html`.

## Shopify Online Store 2.0 Theme

The Shopify theme source, migration checklist, and store setup requirements are in [`shopify-theme/README.md`](./shopify-theme/README.md) and [`SHOPIFY_MIGRATION_CHECKLIST.md`](./SHOPIFY_MIGRATION_CHECKLIST.md). The existing static build/deploy workflow is unchanged.
