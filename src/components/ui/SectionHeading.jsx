export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className = '',
}) {
  const alignClasses = align === 'center' ? 'text-center mx-auto' : 'text-left';
  const ruleClasses = align === 'center' ? 'mx-auto' : '';

  return (
    <div className={`max-w-2xl ${alignClasses} ${className}`}>
      {eyebrow && (
        <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-cyan">
          <span className="h-px w-6 bg-gold" aria-hidden="true" />
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
        {title}
      </h2>
      <div className={`mt-4 h-[3px] w-14 rounded-full bg-gold ${ruleClasses}`} aria-hidden="true" />
      {description && (
        <p className="mt-5 text-base leading-relaxed text-slate sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
