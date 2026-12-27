# Design System — Shajam Marketing Agency

All tokens are defined centrally in Tailwind configuration (`tailwind.config.js` or CSS `@theme` in `src/index.css`) and referenced via semantic classes rather than scattered hardcoded hex values.

## Colour Tokens
| CSS / Tailwind Token | Value | Contrast / Usage Notes |
| --- | --- | --- |
| `--color-navy` (`bg-navy`) | `#0B1622` | Primary page background |
| `--color-surface` (`bg-surface`) | `#111F2D` | Cards, elevated bands, modals/drawers |
| `--color-surface-light` (`bg-surface-light`) | `#17293B` | Hover states, subtle raised controls |
| `--color-gold` (`text-gold`, `bg-gold`) | `#F5C900` | Primary buttons (paired with `#0B1622` dark text for high contrast) |
| `--color-gold-hover` | `#DFB600` | Primary button hover state |
| `--color-cyan` (`text-cyan`) | `#18B8E8` | Sparse accent: icons, focus rings, subtle underlines |
| `--color-white` (`text-white`) | `#FFFFFF` | Primary text on `#0B1622` / `#111F2D` |
| `--color-slate` (`text-slate`) | `#AAB5C0` | Secondary copy (meets WCAG AA contrast against `#0B1622`) |

## Typography Scale
- **Display / Hero H1:** `clamp(2.25rem, 5vw, 4rem)`, bold/extrabold, tight leading (`1.08–1.12`), tracking `-0.02em`.
- **Section H2:** `clamp(1.75rem, 3.2vw, 2.75rem)`, bold, leading `1.15`.
- **Category H3:** `clamp(1.375rem, 2.2vw, 1.875rem)`, semibold/bold.
- **Card Title:** `1.0625rem–1.125rem` (`17–18px`), semibold.
- **Body Large:** `1.0625rem–1.125rem`, leading `1.65`.
- **Body Regular:** `0.9375rem–1rem`, leading `1.6`.
- **Eyebrow / Meta:** `0.75rem` (`12px`), uppercase, tracking `0.14em–0.18em`, medium/semibold.

## Spacing & Layout
- **Container:** Max width `1280px` (`max-w-7xl`), centered, horizontal padding `px-4 sm:px-6 lg:px-8`.
- **Section Rhythm:** `py-16 sm:py-20 lg:py-24` for generous editorial breathing room.
- **Card Padding:** `p-5` on mobile, `p-6` on desktop.
- **Grid Gaps:** `gap-5` to `gap-8` depending on density.

## Border Radius
- **Buttons & Inputs:** `rounded-lg` (`8px`) or `rounded-full` for pill eyebrows.
- **Product & Value Cards:** `rounded-2xl` (`16px`) with crisp `1px solid rgba(255, 255, 255, 0.08)` border.
- **Image Containers:** `rounded-xl` (`12px`) with consistent `aspect-[4/3]` ratio.

## Shadows & Elevation
- Prefer clean border contrast and subtle surface shifts over heavy drop shadows.
- Card hover elevation: subtle border highlight (`border-gold/40` or `border-white/20`) and gentle image scale (`scale-[1.03]`).
- Sticky header: translucent `#0B1622/90` with `backdrop-blur-md` and subtle bottom hairline.

## Buttons
- **Primary (Gold):** `bg-gold text-navy font-semibold hover:bg-gold-hover` — used for core CTAs (`Explore Our Services`, `Chat With Us on WhatsApp`).
- **Secondary (Outline):** `border border-white/25 text-white hover:border-gold hover:text-gold` — used for secondary actions (`Call Shajam`, `Connect on WhatsApp`).
- **Ghost / Card Enquiry:** Compact button or link with WhatsApp icon, clear accessible label, and visible `focus-visible:ring-2 focus-visible:ring-cyan`.

## Responsive & Motion Principles
- Mobile-first base styles enhanced via `sm`, `md`, `lg`, `xl` breakpoints.
- Transitions kept subtle (`150–300ms ease-out`).
- Respect `@media (prefers-reduced-motion: reduce)` by disabling smooth-scroll and non-essential animations.
