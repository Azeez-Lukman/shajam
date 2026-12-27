# Image Asset Guide — Shajam Marketing Agency

## Directory Structure
All local public assets are organized by category:
```text
public/images/
├── branding/      # Official Shajam logo (SVG/PNG) and business card reference
├── furniture/     # Luxury beds, sofas, bedroom & living room furniture
├── gadgets/       # Smartphones, laptops, computing devices, accessories
├── automobiles/   # SUVs, sedans, luxury vehicles, modern automobiles
├── electronics/   # Smart TVs, refrigerators, washing machines, generators
└── real-estate/   # Modern houses, luxury duplexes, apartments, interiors
```

## Naming Convention
Use lowercase kebab-case with category prefix and descriptive subject:
- `furniture-luxury-bed-01.jpg`
- `gadgets-modern-laptop-01.jpg`
- `automobiles-executive-suv-01.jpg`
- `electronics-smart-tv-01.jpg`
- `real-estate-modern-duplex-01.jpg`

## Recommended Image Specs
- **Aspect Ratio:** `4:3` (e.g. `1200×900` px) or `16:10` for hero banners to match `SafeImage` containers cleanly without awkward cropping.
- **Format:** `WebP` or optimized `JPG` (`< 250 KB` per card image where possible).
- **Color & Framing:** Well-lit, clean photography that sits crisply against dark Midnight Navy (`#0B1622`) and Deep Surface (`#111F2D`) cards.

## Placeholder Image Strategy (Current)
Because no actual Shajam product photography exists in the workspace yet:
- High-resolution, category-accurate placeholder URLs (Unsplash) will be centralized inside `src/data/services.js` during Phase 3.
- **No image URLs are hardcoded inside React components.**
- Every image includes descriptive `alt` text, `loading="lazy"` (except above-the-fold hero imagery), and an `onError` fallback card via `SafeImage`.

## How to Replace Placeholder Images Later
1. Save the real Shajam photograph into the matching folder under `public/images/<category>/`.
2. Open `src/data/services.js`.
3. Update that item's `image` property from the external URL to the local path, e.g.:
   ```js
   image: '/images/furniture/furniture-luxury-bed-01.webp',
   alt: 'Upholstered luxury king-size bed frame from Shajam',
   ```
4. Update `title` and `description` if needed, keeping copy factual (no invented prices or specs).
5. Rebuild (`npm run build`) and verify in the browser.

## Current Branding Assets
- `public/images/branding/shajam-s-mark.png` — Official gold & cyan `S` emblem extracted from the Shajam business card with transparent background (referenced in `src/config/brand.js` as `logoSrc` and used as favicon).
- `public/images/branding/shajam-card-qr.png` — Official QR code extracted from the back of the Shajam business card (`#0B1622` on `#FFFFFF` with quiet zone, referenced in `src/config/brand.js` as `whatsappQrSrc`).

## Replacing the Logo
1. Place the official logo file (prefer transparent SVG or PNG) in `public/images/branding/shajam-logo.svg`.
2. Open `src/config/brand.js` and set `logoSrc: '/images/branding/shajam-logo.svg'`.
3. `BrandLogo` will automatically switch from the text wordmark to the official image asset.
