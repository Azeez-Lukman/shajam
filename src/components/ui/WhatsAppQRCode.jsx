import { brand } from '../../config/brand';
import { contacts } from '../../config/contacts';

export function WhatsAppQRCode() {
  return (
    <a
      href={contacts.whatsapp.baseUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open WhatsApp chat with ${brand.fullName} (${contacts.whatsapp.display})`}
      className="block h-full w-full rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan focus-visible:ring-offset-2"
    >
      <img
        src={brand.whatsappQrSrc}
        alt={brand.whatsappQrAlt}
        width="176"
        height="176"
        loading="lazy"
        className="h-full w-full object-contain"
      />
    </a>
  );
}
