import { MessageCircle, Phone } from 'lucide-react';
import { brand } from '../../config/brand';
import { contacts } from '../../config/contacts';
import { categoryNavLinks, navLinks } from '../../config/navigation';
import { buildWhatsAppUrl } from '../../utils/whatsapp';
import { BrandLogo } from '../navigation/BrandLogo';
import { Container } from './Container';

export function Footer() {
  return (
    <footer className="bg-navy text-slate">
      <Container className="py-14 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <BrandLogo />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate">
              {brand.shortDescription}
            </p>
            <p className="mt-3 text-xs font-semibold uppercase tracking-[0.14em] text-gold">
              {brand.tagline}
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.14em] text-white">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-gold"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.14em] text-white">
              Service Categories
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {categoryNavLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-gold"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.14em] text-white">
              Contact Us
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-white transition-colors hover:text-gold"
                >
                  <MessageCircle className="h-4 w-4 text-gold" aria-hidden="true" />
                  <span>WhatsApp: {contacts.whatsapp.display}</span>
                </a>
              </li>
              <li>
                <a
                  href={contacts.phone.href}
                  className="inline-flex items-center gap-2.5 text-white transition-colors hover:text-cyan"
                >
                  <Phone className="h-4 w-4 text-cyan" aria-hidden="true" />
                  <span>Telephone: {contacts.phone.display}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate/80 sm:flex-row">
          <p>
            © {brand.copyrightYear} {brand.fullName}. All rights reserved.
          </p>
          <p>{brand.positioning}</p>
        </div>
      </Container>
    </footer>
  );
}
