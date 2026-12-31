# Changelog — Shajam Marketing Agency

All notable project milestones are recorded here.

### Changed (Hero Local Slideshow & Furniture Order)
- Replaced external Unsplash hero slides with the 4 best-fitting local high-resolution category images (`re-cantilever-residence.jpg`, `furn-charcoal-sectional.jpg`, `elec-mivi-soundbar.jpg`, `re-emerald-frame-villa.jpg`).
- Reordered Furniture so hero sofas, beds, and dining lead, with both TV consoles positioned cleanly in the middle.

### Changed (Gadgets Refresh)
- Replaced Gadgets gallery with 9 new studio photos (`gad-*.jpg`: iPhone Pro Lineup, iPhone Collection, Samsung Galaxy Z Fold, HP Laptop Trio, HP Slim Laptop, Modern Everyday Laptop, PlayStation 5 Console, PlayStation Black Edition, PlayStation Crimson Edition).

### Changed (Furniture Curated Refresh)
- Retained black channel-tufted bed frame plus two standout TV consoles (`Black Marble Luxury Media Wall`, `Fluted Wood & Marble TV Console`).
- Replaced remaining Furniture items with 9 new studio photos (`furn-*.jpg`).

### Changed (Electronics Refresh)
- Replaced Electronics gallery with 9 new studio photos (`elec-*.jpg`: Toshiba 4K Smart TV, Smart Roku TV, Split Air Conditioner, Portable Air Cooler, Soundbar & Subwoofer System, Home Cinema Soundbar Set, Surround Home Theatre System, Standing Pedestal Fan, Compact Table Fan).

### Changed (Marketplace Branding, Real Estate & Home Appliances Refresh)
- Updated remaining `E-Commerce` / `ecommerce` references to `Marketplace` across `brand.js`, `AboutSection.jsx`, `services.js`, `index.html`, and `package.json`.
- Replaced Real Estate gallery with 7 new modern property photos (`re-*.jpg`).
- Replaced Home Appliances gallery with 8 new studio appliance photos (`ha-*.jpg`).

### Added (Taller Frames & Full-Screen Lightbox)
- Enlarged product image frames in `ProductCard` from `aspect-[4/3]` to `aspect-[4/5] sm:aspect-square` so portrait and square photos fit naturally, especially on mobile.
- Added `src/components/sliders/ImageLightbox.jsx` — clickable, full-screen, swipeable image viewer scoped per category with keyboard arrows, `Escape` / click-to-close, counter, and direct WhatsApp CTA.

### Added (Hero Background Slideshow)
- Upgraded `HeroSection` to smoothly crossfade between 4 curated high-resolution lifestyle images (`src/config/brand.js` → `heroImages`: Furniture interior, Real Estate duplex, Automobiles, Gadgets workspace) every `5.5s` with clickable indicator dots and `prefers-reduced-motion` support.

### Changed (TV & Bikes)
- Replaced Electronics TV with Samsung QLED Smart TV (`electronics-samsung-qled-tv.jpg`, `Starting from ₦70,000`).
- Added Honda Sport Scooter and TVS Commuter Bike to Automobiles (`autos-honda-scooter.jpg`, `autos-tvs-bike.jpg`).

### Changed (Furniture Expansion)
- Replaced Custom Wood Wardrobe with glossy blush pink wardrobe (`furniture-pink-wardrobe.jpg`, `Starting from ₦50,000`).
- Added 8 modern TV console / media wall showcase designs under `public/images/furniture/`.

### Changed (Automobiles Refresh)
- Replaced Automobiles images with 7 unique vehicle showcase photos under `public/images/automobiles/` (Lexus RX 350, Mercedes-Benz GLC, Mercedes-Benz CLE, Toyota Camry, Modern Toyota SUV, Honda Civic, Subaru Forester; skipped duplicate white GLC upload).

### Changed (Real Estate)
- Replaced placeholder Real Estate images with 9 real property photos under `public/images/real-estate/` — all 6 categories now use authentic local photography.

## [2.0.0] — Rebrand to Dogare E-Commerce & Dark/Light Theme Switch (2026-12-28)
### Added
- Extracted transparent **Dogare** cyan & gold `D` shopping-bag emblem (`public/images/branding/dogare-d-mark.png`) and updated site favicon.
- Added accessible, persistent Dark / Light (white) theme toggle (`src/components/ui/ThemeToggle.jsx`) in desktop and mobile navigation, using high-contrast professional palettes in `src/index.css` (`localStorage` key `dogare-theme`, zero flash inline loader in `index.html`).

### Changed
- Rebranded all visible copy, navigation (`Why Dogare`), metadata, WhatsApp messages, and package name from **Shajam Marketing Agency** to **Dogare E-Commerce**.
- Preserved high-contrast dark navy overlay and crisp white text over the full-bleed Hero photograph in both dark and light modes.

## [1.2.0] — Client-Approved Category Starting Prices (2026-12-27)
### Added
- Added centralized `startingPrice` field to all 6 categories in `src/data/services.js` (`Starting from ₦50,000` for Furniture & Electronics, `Starting from ₦40,000` for Gadgets, `Starting from ₦1,000,000` for Automobiles, `Price on enquiry` for Real Estate & Home Appliances).
- Rendered clean gold-accented starting price badge in `CategorySlider` headers and added a transparent guide-price note in `ServicesSection`.

### Changed (Furniture)
- Replaced placeholder Furniture images with 4 real photos under `public/images/furniture/` (Luxury Upholstered Bed, Modern Sectional Sofa, Luxury Dining Set, Custom Wood Wardrobe).

### Changed (Electronics)
- Replaced placeholder Electronics images with 3 real photos under `public/images/electronics/` (Smart Televisions, Home Theatre Speaker System, Standing Fans).

### Changed (Automobiles)
- Replaced placeholder Automobiles images with 4 real photos under `public/images/automobiles/` (Mercedes-Benz Luxury SUVs, Toyota Pickup Trucks, Chevrolet Pickup Trucks, Sport Motorcycles).

### Changed (Gadgets)
- Replaced placeholder Gadgets images with 5 real product photos under `public/images/gadgets/` (Samsung Galaxy S24 Ultra, iPhone Collection, Business & Everyday Laptops, Over-Ear Wireless Headphones, Apple iPad Collection).

## [1.1.0] — Added Home Appliances Service Category (2026-12-27)
### Added
- Added 6th service category **Home Appliances** (`#home-appliances`) with 4 real product photographs saved locally under `public/images/home-appliances/` (Twin-Tub Washing Machines, Front-Load Washer & Dryer Pair, Double-Door Refrigerators, Standing Gas Cookers).
- Added Home Appliances to `src/config/navigation.js` (appears in category jump pills and Footer).
- Updated `ServicesSection` heading to "Six Categories. Endless Possibilities."

## [1.0.2] — Simplified Full-Bleed Editorial Hero (2026-12-26)
### Changed
- Removed the "Five Core Categories" box from `HeroSection` for a cleaner, simpler, more distinctive opening section.
- Added a full-bleed luxury contemporary background photograph configured centrally in `src/config/brand.js` (`heroImageSrc`) with smooth directional Midnight Navy overlays for strong readability.

## [1.0.1] — Official Business Card Assets & Clean Background (2026-12-26)
### Added
- Extracted official gold/cyan `S` emblem (`public/images/branding/shajam-s-mark.png`, transparent background) from the supplied Shajam business card and wired it into `BrandLogo` and site favicon.
- Extracted official QR code (`public/images/branding/shajam-card-qr.png`, high-contrast Midnight Navy on Pure White with quiet zone) from the back of the business card and wired it into `ContactSection`.

### Changed
- Removed the graph-like grid background pattern (`.shajam-grid-pattern`) from `src/index.css`, `HeroSection`, `ServicesSection`, and `HowItWorksSection` for a cleaner, more authentic editorial finish.
- Removed decorative floating circle outlines from `HeroSection`.

## [1.0.0] — Phase 6: Final Documentation & Handover (2026-12-26)
### Completed
- Finalized root `README.md` with complete installation, build, architecture, asset replacement, contact, and static deployment instructions (Netlify, Vercel, Cloudflare Pages).
- Marked Phase 6 complete in `docs/IMPLEMENTATION_PLAN.md`.
- Confirmed all 13 documentation files in `docs/` are accurate and aligned with the final codebase.

## [0.5.0] — Phase 5: Polish, Testing & Optimisation (2026-12-26)
### Added
- Added Open Graph and Twitter Card SEO metadata in `index.html`.
- Added accessible keyboard skip-to-content link in `src/App.jsx`.

### Verified
- `npm run build` passed in `4.18s` (`dist/index.html` 1.84 kB, CSS 32.96 kB, JS 275.38 kB).
- All 25 curated placeholder image URLs returned HTTP `200`.
- Preview server (`http://localhost:4173`) served index (`200`) and QR code SVG (`200`, `8,556 bytes`).
- Updated `docs/TESTING_CHECKLIST.md` with honest verification status (interactive Chrome DevTools check pending user enabling remote debugging or manual review).

## [0.4.0] — Phase 4: Integrations & Interactions (2026-12-26)
### Added
- Generated local vector QR code asset `public/images/branding/shajam-whatsapp-qr.svg` encoding `https://wa.me/2348106257551` (Midnight Navy `#0B1622` on Pure White `#FFFFFF`, Error Correction M).
- Added `whatsappQrSrc` and `whatsappQrAlt` to `src/config/brand.js`.
- Built `src/components/ui/WhatsAppQRCode.jsx` and wired it into `ContactSection` in `src/App.jsx`.
- Verified all WhatsApp click-to-chat URLs (default, category, and item-level encoding) and telephone link (`tel:+2347074145948`).

## [0.3.0] — Phase 3: Product Category Showcases (2026-12-26)
### Added
- Created centralized `src/data/services.js` containing all 5 categories (Furniture, Gadgets, Automobiles, Electronics, Real Estate) with 25 curated placeholder items and pre-filled WhatsApp enquiry messages.
- Built `ProductCard`, `SliderControls`, and independent `CategorySlider` with responsive 1/2/3 card layouts, touch/swipe support, keyboard arrow navigation, and dot indicators.
- Built `ServicesSection` with quick category jump navigation and mounted it in `src/App.jsx`.

## [0.2.0] — Phase 2: Core Website Structure (2026-12-26)
### Added
- Created `useActiveSection` hook using `IntersectionObserver` for active navigation states.
- Built `BrandLogo`, sticky `Navbar`, and accessible `MobileMenu` (`Escape` key close, ARIA attributes).
- Built `HeroSection`, `AboutSection`, `WhyShajamSection`, `HowItWorksSection`, `ContactSection` (with `qrSlot` ready for Phase 4), and `Footer`.
- Wired complete single-page layout skeleton in `src/App.jsx` with `#services` anchor placeholder for Phase 3.

## [0.1.0] — Phase 1: Project Setup & Design System (2026-12-26)
### Added
- Configured Vite (`vite.config.js`), React 19, Tailwind CSS v4 (`@tailwindcss/vite`), and Lucide React in `package.json`.
- Added SEO metadata, Google Fonts (`Plus Jakarta Sans` & `Inter`), and custom `public/favicon.svg` in `index.html`.
- Defined centralized brand colour tokens (`#0B1622`, `#111F2D`, `#F5C900`, `#18B8E8`, `#FFFFFF`, `#AAB5C0`), subtle geometric grid pattern, focus-visible styles, and reduced-motion rules in `src/index.css`.
- Created centralized config modules: `src/config/brand.js`, `src/config/contacts.js`, `src/config/navigation.js`.
- Created URL-encoded WhatsApp helper utility in `src/utils/whatsapp.js`.
- Built reusable UI primitives: `Container`, `Button`, `SectionHeading`, and `SafeImage` (with error fallback).

## [0.0.0] — Phase 0: Discovery & Foundation (2026-12-26)
### Added
- Created complete project directory skeleton (`public/images/*`, `docs/`, `src/*`).
- Added all 13 project documentation files under `docs/`.
- Added root `README.md` and `.gitignore`.

### Notes
- Verified empty initial workspace (`c:\Users\USER\Documents\shajam`).
- Verified installed toolchain: Node.js `v24.18.0`, npm `11.16.0`.
- Confirmed no standalone Shajam logo or business card image file was present in the workspace; documented interim text-based wordmark strategy until assets are supplied.
