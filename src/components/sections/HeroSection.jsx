import { ArrowDownRight, MessageCircle } from 'lucide-react';
import { brand } from '../../config/brand';
import { buildWhatsAppUrl } from '../../utils/whatsapp';
import { Container } from '../layout/Container';
import { Button } from '../ui/Button';

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-[560px] items-center overflow-hidden border-b border-white/10 bg-navy lg:min-h-[650px]"
    >
      {/* Full-bleed editorial background image */}
      {brand.heroImageSrc && (
        <img
          src={brand.heroImageSrc}
          alt={brand.heroImageAlt}
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
      )}

      {/* Controlled navy editorial overlay for crisp contrast and warmth */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/82 to-navy/45"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-navy/90 via-transparent to-navy/35"
      />

      <Container className="relative z-10 py-20 sm:py-28 lg:py-32">
        <div className="max-w-2xl">
          <div className="mb-6 inline-flex items-center gap-2.5">
            <span className="h-[2px] w-8 bg-gold" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              {brand.positioning}
            </span>
          </div>

          <h1 className="font-display text-[clamp(2.5rem,5.4vw,4.5rem)] font-extrabold leading-[1.06] tracking-[-0.025em] text-white">
            Everything You Need.{' '}
            <span className="block text-gold">All in One Place.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate sm:text-lg">
            From luxury furniture and modern gadgets to automobiles, electronics
            and real estate, Shajam connects you to quality products and
            opportunities, both new and fairly used.
          </p>

          <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
            <Button as="a" href="#services" variant="primary" size="lg">
              Explore Our Services
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button
              as="a"
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              size="lg"
              className="backdrop-blur-xs bg-navy/35"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Connect on WhatsApp
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
