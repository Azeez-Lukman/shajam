# Component Architecture — Shajam Marketing Agency

## Directory Layout (`src/`)
```text
src/
├── assets/                  # Local bundled static assets (if needed)
├── components/
│   ├── layout/              # Page shell, Container, Footer
│   ├── navigation/          # Navbar, MobileMenu, BrandLogo
│   ├── sections/            # Hero, About, Services, WhyShajam, HowItWorks, Contact
│   ├── sliders/             # CategorySlider, ProductCard, SliderControls
│   └── ui/                  # Button, SectionHeading, WhatsAppQRCode, SafeImage
├── config/
│   ├── brand.js             # Brand name, tagline, logo config, social metadata
│   ├── contacts.js          # Central phone numbers, WhatsApp base URL & builders
│   └── navigation.js        # Header/footer links and section IDs
├── data/
│   └── services.js          # All 5 categories, copy, pre-filled messages, image entries
├── hooks/
│   └── useActiveSection.js  # IntersectionObserver active nav link tracker
├── utils/
│   └── whatsapp.js          # URL-safe WhatsApp click-to-chat message encoder
├── App.jsx
├── main.jsx
└── index.css
```

## Component Responsibilities
- **`BrandLogo`**: Renders the official logo asset if configured, or the refined text-based Shajam wordmark fallback.
- **`Navbar` & `MobileMenu`**: Sticky navigation with active state highlighting, accessible mobile drawer (`aria-expanded`, `Escape` to close, scroll-lock safety), and WhatsApp CTA.
- **`SectionHeading`**: Consistent eyebrow label, display heading, optional description, and subtle gold accent rule.
- **`Button`**: Shared button/anchor primitive supporting `primary`, `secondary`, and `ghost` variants with focus rings.
- **`SafeImage`**: Responsive image wrapper enforcing aspect ratio, `loading="lazy"`, descriptive `alt` text, and a graceful fallback state if an image fails to load.
- **`ServicesSection`**: Renders the five category anchors and mounts an independent `CategorySlider` for each category.
- **`CategorySlider`**: Owns its own slide index, responsive viewport count (`1` mobile / `2` tablet / `3` desktop), touch/swipe handlers, keyboard arrow support, and `SliderControls` (prev/next buttons + position indicator).
- **`ProductCard`**: Clean editorial card showing `SafeImage`, product label, optional short description, and pre-filled WhatsApp enquiry action.
- **`WhatsAppQRCode`**: Renders a real, scannable QR code pointing to `https://wa.me/2348106257551` with high contrast and instruction label.

## Data Flow Principles
- Zero hardcoded phone numbers, URLs, or image links inside presentational components.
- Everything flows downward from `src/config/*` and `src/data/services.js` into reusable components.
- Each `CategorySlider` maintains isolated React state so interacting with one category never shifts another.
