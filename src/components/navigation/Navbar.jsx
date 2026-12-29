import { useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { navLinks } from '../../config/navigation';
import { buildWhatsAppUrl } from '../../utils/whatsapp';
import { useActiveSection } from '../../hooks/useActiveSection';
import { Container } from '../layout/Container';
import { Button } from '../ui/Button';
import { ThemeToggle } from '../ui/ThemeToggle';
import { BrandLogo } from './BrandLogo';
import { MobileMenu } from './MobileMenu';

const sectionIds = navLinks.map((link) => link.id);

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const activeSection = useActiveSection(sectionIds);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-navy/92 backdrop-blur-md">
      <Container>
        <div className="flex h-[72px] items-center justify-between gap-4">
          <BrandLogo />

          <nav aria-label="Primary navigation" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      aria-current={isActive ? 'page' : undefined}
                      className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                        isActive
                          ? 'text-gold'
                          : 'text-slate hover:text-white'
                      }`}
                    >
                      {link.label}
                      {isActive && (
                        <span
                          className="absolute inset-x-3.5 -bottom-0.5 h-[2px] rounded-full bg-gold"
                          aria-hidden="true"
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <ThemeToggle />
            <Button
              as="a"
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              size="sm"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp Us
            </Button>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-surface text-white transition-colors hover:border-gold hover:text-gold cursor-pointer"
            >
              {menuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </Container>

      <MobileMenu
        isOpen={menuOpen}
        activeSection={activeSection}
        onClose={() => setMenuOpen(false)}
      />
    </header>
  );
}
