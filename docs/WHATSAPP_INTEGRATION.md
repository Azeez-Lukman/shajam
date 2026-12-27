# WhatsApp & Contact Integration — Shajam Marketing Agency

## Central Configuration
All contact values live in `src/config/contacts.js` and URL builders live in `src/utils/whatsapp.js`. Never hardcode phone numbers or `wa.me` links inside UI components.

## Official Contact Numbers
- **WhatsApp:** `08106257551` (International E.164: `2348106257551`)
- **Base WhatsApp URL:** `https://wa.me/2348106257551`
- **Telephone:** `07074145948` (`tel:+2347074145948`)

## Click-to-Chat URL Builder
```js
export function buildWhatsAppUrl(message) {
  const base = 'https://wa.me/2348106257551';
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}
```
External WhatsApp anchors use `target="_blank" rel="noopener noreferrer"` so desktop users stay on the site while mobile users hand off cleanly to the WhatsApp app.

## Pre-Filled Enquiry Messages
| Category | Pre-Filled Message |
| --- | --- |
| General | `Hello Shajam, I'd like to make an enquiry about your products and services.` |
| Furniture | `Hello Shajam, I'm interested in your furniture collection. Kindly share more details.` |
| Gadgets | `Hello Shajam, I'm interested in your gadgets. Kindly share available options.` |
| Automobiles | `Hello Shajam, I'd like to enquire about your available vehicles.` |
| Electronics | `Hello Shajam, I'm interested in your electronics collection.` |
| Real Estate | `Hello Shajam, I'd like to enquire about your available properties.` |

For individual product cards, the helper appends the specific card label, e.g.:
`Hello Shajam, I'm interested in your furniture collection — specifically "Contemporary Living Room Sofa". Kindly share more details.`

## Telephone Integration
The Call button uses `href="tel:+2347074145948"` and displays the local Nigerian format `07074145948` clearly in readable text.

## QR Code Integration
- Location: Section 07 (Contact / Final CTA), honoring the business card's *"SCAN TO CONNECT"* motif.
- Target URL: `https://wa.me/2348106257551` (with optional general enquiry text).
- Implementation (Phase 4): Generate a real, scannable QR code (high error correction, dark navy foreground on pure white quiet-zone container for instant phone camera scanning).
- Required accompanying label: **"Scan with your phone camera."**
