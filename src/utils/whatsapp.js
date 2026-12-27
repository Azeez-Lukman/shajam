import { contacts } from '../config/contacts.js';

/**
 * Builds a properly URL-encoded WhatsApp click-to-chat URL.
 * @param {string} [message] Optional pre-filled message text.
 * @returns {string}
 */
export function buildWhatsAppUrl(message) {
  const base = contacts.whatsapp.baseUrl;
  const text = (message ?? contacts.whatsapp.defaultMessage).trim();
  if (!text) return base;
  return `${base}?text=${encodeURIComponent(text)}`;
}

/**
 * Builds a WhatsApp URL tailored to a specific category and optional product label.
 * @param {string} baseCategoryMessage Category-level default enquiry message.
 * @param {string} [itemLabel] Specific product card label.
 * @returns {string}
 */
export function buildProductWhatsAppUrl(baseCategoryMessage, itemLabel) {
  if (!itemLabel) return buildWhatsAppUrl(baseCategoryMessage);
  const message = `${baseCategoryMessage} I'd specifically like to ask about: ${itemLabel}.`;
  return buildWhatsAppUrl(message);
}
