# Responsiveness Guidelines — Shajam Marketing Agency

## Target Viewports
Layouts are built mobile-first and verified at these five reference widths:
| Viewport | Class / Tier | Layout Behaviour |
| --- | --- | --- |
| `360px` | Small Mobile | Single-column flow, compact padding, 1 slider card visible |
| `390px` | Standard Mobile | Single-column flow, comfortable touch targets (≥44px), 1 slider card |
| `768px` | Tablet (`md`) | Balanced 2-column grids, 2 slider cards visible side-by-side |
| `1024px` | Laptop (`lg`) | Full desktop nav bar, 3 slider cards visible, multi-column hero & contact |
| `1440px` | Desktop (`xl`+) | Centered `max-w-7xl` container with generous margins, 3 slider cards |

## Slider Responsiveness
Each of the five category sliders adapts independently:
- **Mobile (`< 640px`):** 1 card per view with natural horizontal touch/swipe (`scroll-snap-type: x mandatory` or pointer swipe support) and previous/next controls.
- **Tablet (`640px – 1023px`):** 2 cards per view with smooth stepped translation and prev/next buttons.
- **Desktop (`≥ 1024px`):** 3 cards per view with prev/next buttons and position indicator.

## Zero Overflow Policy
- Wrap horizontal tracks inside `overflow-hidden` containers so sliders never widen the document body.
- Use `min-w-0` on flex/grid children containing text or media.
- Ensure typography uses responsive `clamp()` sizes so headings never clip on `360px` screens.

## Accessibility & Reduced Motion
- Minimum touch target size: `44×44px` for navigation toggles, slider arrows, and CTAs.
- Respect `@media (prefers-reduced-motion: reduce)` for scroll behavior and slider transitions.
- Maintain visible focus outlines (`focus-visible:ring-2 focus-visible:ring-cyan`) for keyboard navigation.
