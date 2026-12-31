import { useEffect, useRef, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../../utils/whatsapp';
import { ProductCard } from './ProductCard';
import { SliderControls } from './SliderControls';
import { ImageLightbox } from './ImageLightbox';

function getVisibleCount() {
  if (typeof window === 'undefined') return 3;
  if (window.innerWidth >= 1024) return 3;
  if (window.innerWidth >= 640) return 2;
  return 1;
}

export function CategorySlider({ category }) {
  const [visibleCount, setVisibleCount] = useState(getVisibleCount);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const touchStartX = useRef(null);

  const totalItems = category.items.length;
  const maxIndex = Math.max(0, totalItems - visibleCount);

  useEffect(() => {
    const handleResize = () => {
      const nextVisible = getVisibleCount();
      setVisibleCount(nextVisible);
      setCurrentIndex((prev) => Math.min(prev, Math.max(0, totalItems - nextVisible)));
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [totalItems]);

  const handlePrev = () => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => Math.min(maxIndex, prev + 1));
  };

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      handlePrev();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      handleNext();
    }
  };

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return;
    const deltaX = touchStartX.current - event.changedTouches[0].clientX;
    touchStartX.current = null;

    if (Math.abs(deltaX) < 40) return;
    if (deltaX > 0) handleNext();
    else handlePrev();
  };

  // Each card occupies (100 / visibleCount)% of the viewport width.
  const slideWidthPercent = 100 / visibleCount;
  const translateXPercent = -(currentIndex * slideWidthPercent);

  return (
    <article
      id={category.id}
      tabIndex={-1}
      className="scroll-mt-24 rounded-3xl border border-white/10 bg-navy/60 p-5 sm:p-8 lg:p-10"
      aria-labelledby={`${category.id}-heading`}
    >
      {/* Category Header */}
      <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-6 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <div className="mb-2.5 inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em]">
            <span className="text-gold">Category {category.number}</span>
            <span className="h-1 w-1 rounded-full bg-cyan" aria-hidden="true" />
            <span className="text-cyan">{category.name}</span>
          </div>
          <h3
            id={`${category.id}-heading`}
            className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
          >
            {category.heading}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-slate sm:text-base">
            {category.description}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 md:justify-end">
          <a
            href={buildWhatsAppUrl(category.whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-gold transition-colors hover:bg-surface hover:text-white"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Ask about {category.name}</span>
          </a>

          <SliderControls
            categoryName={category.name}
            currentIndex={currentIndex}
            maxIndex={maxIndex}
            onPrev={handlePrev}
            onNext={handleNext}
          />
        </div>
      </div>

      {/* Responsive Track */}
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label={`${category.name} showcase`}
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="mt-7 overflow-hidden rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan focus-visible:ring-offset-4 focus-visible:ring-offset-navy"
      >
        <div
          className="flex -mx-2.5 transition-transform duration-300 ease-out will-change-transform"
          style={{ transform: `translate3d(${translateXPercent}%, 0, 0)` }}
        >
          {category.items.map((item, idx) => (
            <div
              key={item.id}
              className="shrink-0 px-2.5"
              style={{ width: `${slideWidthPercent}%` }}
            >
              <ProductCard
                item={item}
                categoryMessage={category.whatsappMessage}
                onImageClick={() => setLightboxIndex(idx)}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Position Dots */}
      {maxIndex > 0 && (
        <div
          className="mt-6 flex items-center justify-center gap-2"
          aria-label={`${category.name} slide positions`}
        >
          {Array.from({ length: maxIndex + 1 }).map((_, idx) => {
            const isActive = idx === currentIndex;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                aria-label={`Show ${category.name} slide ${idx + 1} of ${maxIndex + 1}`}
                aria-current={isActive ? 'true' : undefined}
                className={`h-2 w-2 rounded-full transition-colors duration-200 cursor-pointer ${
                  isActive ? 'bg-gold' : 'bg-[#94A3B8]/65 hover:bg-[#64748B]'
                }`}
              />
            );
          })}
        </div>
      )}

      <ImageLightbox
        items={category.items}
        categoryName={category.name}
        categoryMessage={category.whatsappMessage}
        activeIndex={lightboxIndex}
        onChangeIndex={setLightboxIndex}
        onClose={() => setLightboxIndex(null)}
      />
    </article>
  );
}
