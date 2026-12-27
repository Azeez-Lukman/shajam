import { useEffect } from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { navLinks } from '../../config/navigation';
import { contacts } from '../../config/contacts';
import { buildWhatsAppUrl } from '../../utils/whatsapp';
import { Button } from '../ui/Button';

export function MobileMenu({ isOpen, activeSection, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      id="mobile-navigation"
      className="border-t border-white/10 bg-surface lg:hidden"
    >
      <nav aria-label="Mobile navigation" className="px-4 py-5 sm:px-6">
        <ul className="flex flex-col gap-1">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <li key={link.id}>
                <a
                  href={link.href}
                  onClick={onClose}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-[44px] items-center justify-between rounded-lg px-3.5 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-navy text-gold'
                      : 'text-slate hover:bg-navy/60 hover:text-white'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-gold"
                      aria-hidden="true"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="mt-5 flex flex-col gap-3 border-t border-white/10 pt-5">
          <Button
            as="a"
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            variant="primary"
            className="w-full"
            onClick={onClose}
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            WhatsApp: {contacts.whatsapp.display}
          </Button>
          <Button
            as="a"
            href={contacts.phone.href}
            variant="secondary"
            className="w-full"
            onClick={onClose}
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call {contacts.phone.display}
          </Button>
        </div>
      </nav>
    </div>
  );
}
