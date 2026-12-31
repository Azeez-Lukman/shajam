import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, MessageCircle, X } from 'lucide-react';
import { buildProductWhatsAppUrl } from '../../utils/whatsapp';

export function ImageLightbox({
  items,
  categoryName,
  categoryMessage,
  activeIndex,
  onChangeIndex,
  onClose,
}) {
  const touchStartX = useRef(null);
  const total = items.length;
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < total;

  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + total) % total);
      } else if (event.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % total);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, activeIndex, total, onClose, onChangeIndex]);

  if (!isOpen) return null;

  const item = items[activeIndex];
  const enquiryUrl = buildProductWhatsAppUrl(categoryMessage, item.title);

  const goPrev = (event) => {
    event?.stopPropagation();
    onChangeIndex((activeIndex - 1 + total) % total);
  };

  const goNext = (event) => {
    event?.stopPropagation();
    onChangeIndex((activeIndex + 1) % total);
  };

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return;
    const deltaX = touchStartX.current - event.changedTouches[0].clientX;
    touchStartX.current = null;

    if (Math.abs(deltaX) < 40) return;
    if (deltaX > 0) goNext();
    else goPrev();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${categoryName} full-size image viewer`}
      onClick={onClose}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-between bg-[#0B1622]/94 p-4 backdrop-blur-sm sm:p-6"
    >
      {/* Top Bar */}
      <div
        className="flex w-full max-w-6xl items-center justify-between gap-4"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan">
            {categoryName}{' '}
            <span className="ml-2 text-slate/80 tabular-nums">
              {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(total).padStart(2, '0')}
            </span>
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close full-screen image"
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-[#111F2D] text-white transition-colors hover:border-gold hover:text-gold cursor-pointer"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* Main Image Stage */}
      <div className="relative flex w-full max-w-6xl flex-1 items-center justify-center py-4">
        {total > 1 && (
          <button
            type="button"
            onClick={goPrev}
            aria-label={`Previous ${categoryName} photo`}
            className="absolute left-0 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#111F2D]/90 text-white transition-colors hover:border-gold hover:text-gold cursor-pointer sm:left-2"
          >
            <ChevronLeft className="h-6 w-6" aria-hidden="true" />
          </button>
        )}

        <img
          src={item.image}
          alt={item.alt}
          onClick={(event) => {
            event.stopPropagation();
            onClose();
          }}
          title="Click to close"
          className="max-h-[72vh] max-w-[88vw] rounded-xl object-contain shadow-2xl cursor-zoom-out select-none sm:max-h-[76vh]"
        />

        {total > 1 && (
          <button
            type="button"
            onClick={goNext}
            aria-label={`Next ${categoryName} photo`}
            className="absolute right-0 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#111F2D]/90 text-white transition-colors hover:border-gold hover:text-gold cursor-pointer sm:right-2"
          >
            <ChevronRight className="h-6 w-6" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Bottom Caption & Quick WhatsApp CTA */}
      <div
        onClick={(event) => event.stopPropagation()}
        className="flex w-full max-w-3xl flex-col items-center justify-between gap-3 rounded-2xl border border-white/15 bg-[#111F2D]/95 px-5 py-3.5 text-center sm:flex-row sm:text-left"
      >
        <div className="min-w-0">
          <p className="truncate font-display text-base font-bold text-white">
            {item.title}
          </p>
          {item.price && (
            <p className="text-xs font-semibold text-gold">{item.price}</p>
          )}
        </div>

        <a
          href={enquiryUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-2 rounded-lg bg-gold px-4 py-2 text-xs font-semibold text-[#0B1622] transition-colors hover:bg-gold-hover sm:text-sm"
        >
          <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Enquire on WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
