import { ChevronLeft, ChevronRight } from 'lucide-react';

export function SliderControls({
  categoryName,
  currentIndex,
  maxIndex,
  onPrev,
  onNext,
}) {
  const canGoPrev = currentIndex > 0;
  const canGoNext = currentIndex < maxIndex;

  return (
    <div className="flex items-center gap-3">
      <span className="hidden text-xs font-semibold tabular-nums text-slate sm:inline">
        {String(currentIndex + 1).padStart(2, '0')} /{' '}
        {String(maxIndex + 1).padStart(2, '0')}
      </span>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onPrev}
          disabled={!canGoPrev}
          aria-label={`Previous ${categoryName} item`}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-surface text-white transition-colors hover:border-gold hover:text-gold disabled:opacity-35 disabled:hover:border-white/15 disabled:hover:text-white disabled:cursor-not-allowed cursor-pointer"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={onNext}
          disabled={!canGoNext}
          aria-label={`Next ${categoryName} item`}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-surface text-white transition-colors hover:border-gold hover:text-gold disabled:opacity-35 disabled:hover:border-white/15 disabled:hover:text-white disabled:cursor-not-allowed cursor-pointer"
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
