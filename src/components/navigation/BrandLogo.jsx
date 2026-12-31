import { brand } from '../../config/brand';

export function BrandLogo({ className = '', showSubtext = true }) {
  return (
    <a
      href="#home"
      className={`group inline-flex items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-navy ${className}`}
      aria-label={`${brand.fullName} — Back to top`}
    >
      {brand.logoSrc ? (
        <img
          src={brand.logoSrc}
          alt={brand.logoAlt}
          width="36"
          height="42"
          className="h-9 w-auto shrink-0 object-contain transition-transform duration-200 group-hover:scale-[1.03] sm:h-10"
        />
      ) : (
        <span
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-gold/50 bg-surface text-lg font-extrabold text-gold"
          aria-hidden="true"
        >
          S
        </span>
      )}
      <span className="flex flex-col leading-none">
        <span className="font-display text-lg font-extrabold tracking-[0.04em] text-white sm:text-xl">
          Dogare
        </span>
        {showSubtext && (
          <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-gold sm:text-[10px]">
            Marketplace
          </span>
        )}
      </span>
    </a>
  );
}
