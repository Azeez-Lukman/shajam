# Website Architecture — Shajam Marketing Agency

## Site Model
Single-page editorial storefront designed for rapid scanning, visual discovery, and low-friction conversion via WhatsApp or telephone.

## Section Order & User Journey
1. **SECTION 01 — Navigation (`#top`)**
   - Persistent sticky header keeping primary navigation and WhatsApp access one tap away.
2. **SECTION 02 — Hero (`#home`)**
   - Establishes positioning (*"Your hub for EVERYTHING"*), showcases multi-category appeal, and routes visitors either down to `#services` or directly to WhatsApp.
3. **SECTION 03 — About Shajam (`#about`)**
   - Builds context and trust quickly: one agency connecting customers across five categories, both new and fairly used.
4. **SECTION 04 — Our Services (`#services`)**
   - Core discovery hub containing five independent, anchored category showcases:
     - `#furniture` — Furniture
     - `#gadgets` — Gadgets
     - `#automobiles` — Automobiles
     - `#electronics` — Electronics
     - `#real-estate` — Real Estate
   - Each showcase pairs editorial framing with its own responsive horizontal image slider and direct WhatsApp enquiry buttons.
5. **SECTION 05 — Why Choose Shajam (`#why-shajam`)**
   - Reinforces practical benefits: Variety, Flexibility, Convenience, Accessibility.
6. **SECTION 06 — How It Works (`#how-it-works`)**
   - Demystifies the process into three steps: `01 — Explore`, `02 — Enquire`, `03 — Connect`.
7. **SECTION 07 — Contact / Final CTA (`#contact`)**
   - Primary conversion anchor with WhatsApp button, telephone button, readable phone numbers, and scannable WhatsApp QR code.
8. **SECTION 08 — Footer**
   - Complete summary navigation, all five category shortcuts, contact numbers, and copyright.

## Navigation Structure
- **Primary Header Links:** `Home` (`#home`), `About` (`#about`), `Our Services` (`#services`), `Why Shajam` (`#why-shajam`), `Contact` (`#contact`) + `WhatsApp` CTA button.
- **Active State Tracking:** Driven by `IntersectionObserver` via a custom hook (`useActiveSection`).
- **Quick Category Jump:** Optional compact category anchor pills at the top of `#services` to help mobile and desktop users jump straight to Furniture, Gadgets, Automobiles, Electronics, or Real Estate.
