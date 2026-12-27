import { useState } from 'react';
import { ImageOff } from 'lucide-react';

export function SafeImage({
  src,
  alt,
  aspectClass = 'aspect-[4/3]',
  className = '',
  imgClassName = '',
  loading = 'lazy',
}) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-surface-light ${aspectClass} ${className}`}
    >
      {!hasError && src ? (
        <img
          src={src}
          alt={alt}
          loading={loading}
          decoding="async"
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover transition-transform duration-500 ease-out ${imgClassName}`}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full flex-col items-center justify-center gap-2 px-4 text-center text-slate"
        >
          <ImageOff className="h-8 w-8 text-gold/70" aria-hidden="true" />
          <span className="text-xs font-medium text-slate/90">
            {alt || 'Image unavailable'}
          </span>
        </div>
      )}
    </div>
  );
}
