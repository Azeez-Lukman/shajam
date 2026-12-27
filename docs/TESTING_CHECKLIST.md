# Testing Checklist — Shajam Marketing Agency

Status markers: `[ ]` Pending · `[x]` Verified · `[-]` N/A

## Functional Testing
- [x] All 8 sections render in the specified order (Navigation → Hero → About → Services → Why Shajam → How It Works → Contact → Footer) *(verified in code & build)*.
- [x] All five category sliders maintain isolated React state (`CategorySlider` mounted independently per category).
- [x] Previous and next slider controls disable gracefully at boundaries.
- [ ] Touch/swipe works smoothly on mobile sliders *(verify on physical device / browser devtools)*.
- [ ] Mobile menu opens, closes on link click, closes on `Escape`, and closes on toggle click *(verify in browser)*.
- [x] Zero nonfunctional buttons or dead links.

## WhatsApp & Telephone Integration
- [x] Header, Hero, Product Card, and Contact WhatsApp links resolve to `https://wa.me/2348106257551`.
- [x] Category and product-specific messages are properly URL-encoded *(verified via Node script)*.
- [x] Telephone links use `tel:+2347074145948` and display `07074145948`.
- [x] External links include `target="_blank" rel="noopener noreferrer"`.

## QR Code
- [x] QR code is genuinely generated (`public/images/branding/shajam-whatsapp-qr.svg`, not a decorative image).
- [x] Encodes `https://wa.me/2348106257551`.
- [x] High contrast (`#0B1622` modules on `#FFFFFF` background with padding quiet zone).
- [x] Accompanied by *"Scan with your phone camera."*
- [ ] Verified decodable / scannable with a physical phone camera.

## Responsiveness
- [ ] `360px` small mobile — no horizontal overflow, 1 card per slider *(Chrome DevTools not attached; verify manually)*.
- [ ] `390px` standard mobile — clean typography and spacing, 1 card per slider.
- [ ] `768px` tablet — balanced grids, 2 cards per slider.
- [ ] `1024px` laptop — desktop nav visible, 3 cards per slider.
- [ ] `1440px` desktop — centered layout, generous margins, 3 cards per slider.

## Accessibility
- [x] Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`) and skip-to-content link.
- [x] Single `<h1>` in Hero; logical heading hierarchy.
- [x] Descriptive `alt` text on all 25 product images.
- [x] Keyboard navigable controls with visible focus rings.
- [x] Adequate color contrast on dark navy and gold buttons.
- [x] `prefers-reduced-motion` respected in `src/index.css`.

## Image Loading & Build
- [x] All 25 placeholder Unsplash image URLs verified returning HTTP `200`.
- [x] Preview server serves `/` (`200`, 1835 bytes) and `/images/branding/shajam-whatsapp-qr.svg` (`200`, 8556 bytes).
- [x] `SafeImage` fallback implemented if an image URL fails.
- [x] `npm run build` succeeds cleanly with zero errors (`4.18s`).
- [ ] Zero console errors or warnings in live browser session *(verify once Chrome DevTools is enabled or opened manually)*.
