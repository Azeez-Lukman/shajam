# Requirements — Shajam Marketing Agency

## Functional Requirements
1. **Navigation (Section 01)**
   - Sticky responsive header with brand identity, links (`Home`, `About`, `Our Services`, `Why Shajam`, `Contact`), and WhatsApp CTA.
   - Smooth scrolling and active section indication.
   - Accessible mobile menu with reliable open/close state.
2. **Hero (Section 02)**
   - Headline: *"Everything You Need. All in One Place."*
   - Brand tagline: *"Your hub for EVERYTHING."*
   - Primary CTA (`Explore Our Services`) and secondary CTA (`Connect on WhatsApp`).
   - Strong editorial typography with gold/cyan accents and lifestyle/product imagery.
3. **About Shajam (Section 03)**
   - Concise brand-focused overview highlighting multi-category connection across new and fairly used options.
4. **Our Services (Section 04)**
   - Five distinct, dedicated category sections: Furniture, Gadgets, Automobiles, Electronics, Real Estate.
   - **Independent image slider per category** (separate navigation state, smooth transitions, keyboard/accessible prev/next controls, touch/swipe support on mobile).
   - Responsive visible cards: ~3 on desktop, ~2 on tablet, 1 on mobile.
   - Each card displays image, descriptive label, optional short description, and category/item-specific WhatsApp enquiry button.
5. **Why Choose Shajam (Section 05)**
   - Four grounded value propositions: Variety, Flexibility, Convenience, Accessibility.
6. **How It Works (Section 06)**
   - Three-step flow: `01 — EXPLORE`, `02 — ENQUIRE`, `03 — CONNECT`.
7. **Contact / Final CTA (Section 07)**
   - Prominent WhatsApp and telephone CTAs.
   - Functional QR code linking directly to `https://wa.me/2348106257551` with instruction *"Scan with your phone camera."*
8. **Footer (Section 08)**
   - Branding, short description, quick links, all five categories, contact numbers, and copyright notice.

## Non-Functional Requirements
- **Responsiveness:** Mobile-first, zero horizontal overflow across 360px, 390px, 768px, 1024px, and 1440px viewports.
- **Accessibility:** Semantic HTML, keyboard-friendly controls, visible focus states, meaningful `alt` text, sufficient color contrast, `prefers-reduced-motion` support.
- **Performance:** Lazy-loaded below-the-fold images, consistent aspect ratios to prevent CLS, lean dependency footprint.
- **Maintainability:** Centralized brand config (`src/config/brand.js`), contact details (`src/config/contacts.js`), navigation (`src/config/navigation.js`), and category/image data (`src/data/services.js`).
- **Reliability:** Sensible image fallbacks when external placeholder assets fail to load.

## Explicit Exclusions (Non-Negotiable)
1. No backend server or API.
2. No database.
3. No authentication or user accounts.
4. No admin dashboard or CMS.
5. No payment gateway or checkout flow.
6. No fake product availability claims.
7. No invented product prices, warranties, or technical specifications.
8. No fabricated customer testimonials or ratings.
9. No unnecessary dependencies.
10. No nonfunctional buttons or decorative controls pretending to work.

## Verified Contact Details
- **WhatsApp:** `08106257551` → `https://wa.me/2348106257551`
- **Telephone:** `07074145948` → `tel:+2347074145948`

## Business Constraints
- No actual Shajam product photography or standalone logo asset is currently available in the workspace.
- Copy must remain truthful and avoid unsupported claims regarding market leadership, guaranteed quality, delivery, or satisfaction.
