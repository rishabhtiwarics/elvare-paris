# Elvare Paris — Haute Parfumerie Official Storefront

Static luxury storefront for **Elvare Paris** (`index.html`, `shop.html`, `about.html`, `contact.html`, `cart.html`, `product-details.html`, `404.html`).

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
