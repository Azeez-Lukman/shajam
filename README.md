# Shajam Marketing Agency

> **"Your hub for EVERYTHING | New & Fairly Used"**

A premium, responsive, single-page digital storefront and product-discovery website for **Shajam Marketing Agency**, showcasing five core categories:

1. **Furniture** — Luxury beds, contemporary sofas, bedroom & living room furniture
2. **Gadgets** — Smartphones, laptops, tablets, computing gear & accessories
3. **Automobiles** — SUVs, sedans, luxury vehicles & crossovers
4. **Electronics** — Smart TVs, refrigerators, washing machines, appliances & power solutions
5. **Real Estate** — Modern houses, luxury duplexes, apartments & interiors

Built with **React 19**, **Vite 6**, **JavaScript (ES Modules)**, **Tailwind CSS v4**, and **Lucide React**. Zero backend, database, authentication, or payment gateway required.

---

## Key Features
- **Eight Structured Sections:** Sticky Navigation, Hero, About, Our Services, Why Choose Shajam, How It Works, Contact (with real scannable WhatsApp QR code), and Footer.
- **Five Independent Category Sliders:** Separate React state per category, responsive card counts (`1` mobile / `2` tablet / `3` desktop), touch/swipe support, keyboard arrow navigation, accessible prev/next controls, and dot indicators.
- **Centralized Brand & Data Architecture:** All brand copy, phone numbers, WhatsApp URLs, navigation links, and product images live under `src/config/` and `src/data/` — zero hardcoded URLs or phone numbers in UI components.
- **WhatsApp & Telephone Conversion Pathways:** URL-encoded click-to-chat enquiry links tailored to every category and individual product card, plus `tel:` links and a local high-contrast vector QR code (`public/images/branding/shajam-whatsapp-qr.svg`).
- **Accessibility & SEO:** Semantic HTML5 landmarks, skip-to-content link, descriptive `alt` text, visible cyan focus rings, `prefers-reduced-motion` support, Open Graph/Twitter metadata, and custom SVG favicon.

---

## Quick Start

### Prerequisites
- Node.js `v18+` (verified on `v24.18.0`)
- npm `v9+` (verified on `11.16.0`)

### Installation & Local Development
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (typically `http://localhost:5173`).

### Production Build & Preview
```bash
npm run build
npm run preview
```
The optimized static output is generated in `dist/`.

---

## Project Structure
```text
shajam/
├── public/
│   ├── images/
│   │   ├── branding/      # shajam-whatsapp-qr.svg + future official logo
│   │   ├── furniture/     # Local Furniture photos (replacement ready)
│   │   ├── gadgets/       # Local Gadgets photos
│   │   ├── automobiles/   # Local Automobiles photos
│   │   ├── electronics/   # Local Electronics photos
│   │   └── real-estate/   # Local Real Estate photos
│   └── favicon.svg
├── docs/                  # Complete project & architecture documentation (13 files)
├── src/
│   ├── components/
│   │   ├── layout/        # Container, Footer
│   │   ├── navigation/    # BrandLogo, Navbar, MobileMenu
│   │   ├── sections/      # Hero, About, Services, WhyShajam, HowItWorks, Contact
│   │   ├── sliders/       # CategorySlider, ProductCard, SliderControls
│   │   └── ui/            # Button, SectionHeading, SafeImage, WhatsAppQRCode
│   ├── config/            # brand.js, contacts.js, navigation.js
│   ├── data/              # services.js (5 categories, 25 items)
│   ├── hooks/             # useActiveSection.js
│   ├── utils/             # whatsapp.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css          # Tailwind v4 @theme brand tokens & global styles
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## Updating Branding & Replacing Placeholder Images
- **Official Logo:** Save your SVG/PNG logo to `public/images/branding/shajam-logo.svg` and set `logoSrc` in `src/config/brand.js`. `BrandLogo` will automatically switch from the text wordmark to the image asset.
- **Product Photos:** Save real Shajam photos into `public/images/<category>/` and update the corresponding `image` path in `src/data/services.js` (e.g., `image: '/images/furniture/bed-01.webp'`). See [docs/IMAGE_ASSET_GUIDE.md](docs/IMAGE_ASSET_GUIDE.md) for full naming and spec guidance.
- **Contact Numbers:** Update `src/config/contacts.js` — every CTA button, footer link, and header link updates automatically.

---

## Contact Details
- **WhatsApp:** `08106257551` — [https://wa.me/2348106257551](https://wa.me/2348106257551)
- **Telephone:** `07074145948`

---

## Deployment
The site is a static Vite build (`dist/`), ready for zero-backend hosting on:
- **Netlify:** Build command `npm run build`, publish directory `dist`
- **Vercel:** Framework preset `Vite`, build command `npm run build`, output directory `dist`
- **Cloudflare Pages:** Build command `npm run build`, build output directory `dist`

---

## Documentation Index
- [Project Overview](docs/PROJECT_OVERVIEW.md)
- [Requirements](docs/REQUIREMENTS.md)
- [Brand Guidelines](docs/BRAND_GUIDELINES.md)
- [Design System](docs/DESIGN_SYSTEM.md)
- [Website Architecture](docs/WEBSITE_ARCHITECTURE.md)
- [Component Architecture](docs/COMPONENT_ARCHITECTURE.md)
- [Content Guidelines](docs/CONTENT_GUIDELINES.md)
- [Image Asset Guide](docs/IMAGE_ASSET_GUIDE.md)
- [Responsiveness](docs/RESPONSIVENESS.md)
- [WhatsApp Integration](docs/WHATSAPP_INTEGRATION.md)
- [Implementation Plan](docs/IMPLEMENTATION_PLAN.md)
- [Testing Checklist](docs/TESTING_CHECKLIST.md)
- [Changelog](docs/CHANGELOG.md)
