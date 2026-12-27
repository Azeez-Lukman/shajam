const variantClasses = {
  primary:
    'bg-gold text-navy hover:bg-gold-hover font-semibold shadow-sm border border-gold',
  secondary:
    'bg-transparent text-white border border-white/25 hover:border-gold hover:text-gold font-medium',
  surface:
    'bg-surface-light text-white border border-white/10 hover:border-cyan/60 hover:text-cyan font-medium',
  ghost:
    'bg-transparent text-slate hover:text-gold font-medium px-2',
};

const sizeClasses = {
  sm: 'min-h-[40px] px-4 py-2 text-sm rounded-lg gap-2',
  md: 'min-h-[46px] px-6 py-2.5 text-sm sm:text-base rounded-lg gap-2.5',
  lg: 'min-h-[52px] px-7 py-3 text-base rounded-xl gap-2.5',
};

export function Button({
  as = 'button',
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}) {
  const Component = as;
  const classes = [
    'inline-flex items-center justify-center whitespace-nowrap transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-navy disabled:opacity-50 disabled:cursor-not-allowed',
    variantClasses[variant] ?? variantClasses.primary,
    sizeClasses[size] ?? sizeClasses.md,
    className,
  ].join(' ');

  return (
    <Component className={classes} {...props}>
      {children}
    </Component>
  );
}
