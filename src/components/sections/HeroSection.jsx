import { useEffect, useState } from 'react';
import { ArrowDownRight, MessageCircle } from 'lucide-react';
import { brand } from '../../config/brand';
import { buildWhatsAppUrl } from '../../utils/whatsapp';
import { Container } from '../layout/Container';
import { Button } from '../ui/Button';

const SLIDE_INTERVAL_MS = 5500;

export function HeroSection() {
  const slides = brand.heroImages ?? [];
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return undefined;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [slides.length]);

  return (
    <section
      id="home"
      className="relative flex min-h-[560px] items-center overflow-hidden border-b border-white/10 bg-[#0B1622] lg:min-h-[650px]"
    >
      {/* Smooth crossfading editorial background images */}
      {slides.map((slide, index) => {
        const isActive = index === activeIndex;
        return (
          <img
            key={slide.src}
            src={slide.src}
            alt={isActive ? slide.alt : ''}
            aria-hidden={!isActive}
            fetchPriority={index === 0 ? 'high' : 'auto'}
            loading={index === 0 ? 'eager' : 'lazy'}
            decoding="async"
            className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-[1400ms] ease-in-out ${
              isActive ? 'opacity-100' : 'opacity-0'
            }`}
          />
        );
      })}

      {/* Controlled navy editorial overlay for crisp contrast and warmth */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#0B1622]/75 via-[#0B1622]/62 to-[#0B1622]/45"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#0B1622]/90 via-transparent to-[#0B1622]/35"
      />

      <Container className="relative z-10 py-20 sm:py-28 lg:py-32">
        <div className="max-w-2xl">
          <div className="mb-6 inline-flex items-center gap-2.5">
            <span className="h-[2px] w-8 bg-gold" aria-hidden="true" />
            <span className="hero-eyebrow text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              {brand.positioning}
            </span>
          </div>

          <h1 className="hero-title font-display text-[clamp(2.5rem,5.4vw,4.5rem)] font-extrabold leading-[1.06] tracking-[-0.025em] text-white">
            Everything You Need.{' '}
            <span className="hero-eyebrow block text-gold">All in One Place.</span>
          </h1>

          <p className="hero-copy mt-6 max-w-xl text-base leading-relaxed text-slate sm:text-lg">
            From luxury furniture and modern gadgets to automobiles, electronics
            and real estate, Dogare connects you to quality products and
            opportunities, both new and fairly used.
          </p>

          <p className="hero-eyebrow mt-4 font-display text-base font-bold tracking-wide text-gold sm:text-lg">
            You have the budget? We have the item.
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
              className="hero-secondary-btn backdrop-blur-xs bg-[#0B1622]/35"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Connect on WhatsApp
            </Button>
          </div>
        </div>
      </Container>

      {/* Subtle slide indicators */}
      {slides.length > 1 && (
        <div
          className="absolute bottom-6 right-6 z-10 flex items-center gap-2 sm:right-10"
          aria-label="Hero background scenes"
        >
          {slides.map((slide, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={slide.src}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Show background scene ${index + 1} of ${slides.length}`}
                aria-current={isActive ? 'true' : undefined}
                className={`h-2 w-2 rounded-full transition-colors duration-300 cursor-pointer ${
                  isActive
                    ? 'bg-gold'
                    : 'bg-[#94A3B8]/70 hover:bg-[#CBD5E1]'
                }`}
              />
            );
          })}
        </div>
      )}
    </section>
  );
}
