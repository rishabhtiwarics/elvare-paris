# Sarkar Store — 1:1 Exact Hero Section Clone

This project is a pixel-perfect, 1:1 exact reproduction of the Hero Section from [sarkar.store](https://www.sarkar.store/).

## Features & 1:1 Specifications

### 1. Typography & Fonts
- **Font Family**: `Unbounded` (loaded locally from `/fonts` with fallback to Google Fonts).
- **Hero Title** (`THE ALTER EGO`, `GAMBIT`, `CREST`):
  - Desktop: `60px`, `font-weight: 300` (Light), `letter-spacing: 0.04em` (`2.4px`), `line-height: normal`.
  - Mobile: `30px`, `font-weight: 300` (Light), `letter-spacing: 0.04em` (`1.2px`), `line-height: normal`.
- **Eyebrow** (`— INTRODUCING`):
  - Desktop: `12px`, `font-weight: 500` (Medium), `letter-spacing: 0.34em` (`4.08px`), with exact `32px × 1px` white indicator line.
  - Mobile: `9px`, `font-weight: 500` (Medium), `letter-spacing: 0.34em` (`3.06px`), with exact `22px × 1px` white indicator line.
- **Notes / Subtitle** (`GAMBIT & CREST`, notes breakdown):
  - Desktop: `11px`, `font-weight: 400` (Regular), `letter-spacing: 0.22em` (`2.42px`), color `#c7c7c7`.
  - Mobile: `8px`, `font-weight: 400` (Regular), `letter-spacing: 0.22em` (`1.76px`), color `#c7c7c7`.

### 2. Button & Icon Specifications
- **Hero CTA Button** (`EXPLORE THE NEW LAUNCH`):
  - Desktop: `width: 440px`, `height: 46px`, `padding: 20px 0`, `font-size: 11px`, `font-weight: 500`, `letter-spacing: 0.2em` (`2.2px`), text uppercase, pure white background (`#ffffff`), black text (`#000000`), border-radius `2px`.
  - Mobile: `width: 100%`, `height: 34px`, `padding: 17px 0`, `font-size: 9px`, `font-weight: 500`, `letter-spacing: 0.16em` (`1.44px`).
- **Icons & Nav**:
  - Exact SVGs for Header Drawer (hamburger 3-bars icon) and Shopping Cart icon.
  - Header "Buy Now" button with exact `12px` font, `#ffffff` background, `#000000` text, `3px` radius.
  - Announcement bar with exact `8px` font, `1px` letter-spacing, uppercase.

### 3. Responsive Breakpoints & Sizing
- Desktop height: `800px` (`--h-d: 800px`, `min-width: 750px`).
- Mobile height: `700px` (`--h-m: 700px`, `< 750px`).
- Left content container (`.sk-hero__copy`): `left: 80px`, `bottom: 75px`, `width: 440px` on desktop; `left: 20px`, `right: 20px`, `bottom: 29px` on mobile.

### 4. Image Carousel & Transitions
- Auto-rotates every **5 seconds** (`data-interval="5"`).
- Smooth `0.9s ease` fade opacity & visibility transition.
- 3 full slides with responsive picture tags:
  1. **THE ALTER EGO** (Desktop: `Combo_Hero_Desktop.webp`, Mobile: `alter-ego-hero-image.webp`)
  2. **GAMBIT** (Desktop: `Gambit_Hero_Desktop.webp`, Mobile: `gambit-hero-image.webp`)
  3. **CREST** (Desktop: `Crest_Hero_Desktop.webp`, Mobile: `crest-hero-image.webp`)

### 5. Header Toggle Tool
- A discreet button in the bottom right corner allows toggling the top navigation header on and off, allowing you to view the Hero Banner either in the full site landing context or completely isolated.

## How to View
Double click [index.html](file:///Users/admin/Desktop/Elvare Paris/index.html) in your browser, or run:
```bash
python3 -m http.server 3000
```
Then open `http://localhost:3000`.
