import { Link } from 'react-router-dom';

/**
 * Reusable Button primitive styled after Linear's restrained high-contrast UI system.
 *
 * @param {'primary'|'accent'|'secondary'|'ghost'|'danger'} variant
 * @param {'sm'|'md'|'lg'} size
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  to,
  href,
  className = '',
  id,
  ...props
}) {
  const baseStyles =
    'inline-flex items-center justify-center gap-2 font-medium tracking-[-0.01em] rounded-lg transition-all duration-150 no-underline cursor-pointer select-none whitespace-nowrap';

  const variantStyles = {
    primary:
      'bg-[var(--color-cta-bg)] text-[var(--color-cta-text)] hover:bg-[var(--color-cta-hover)] border border-transparent shadow-xs active:scale-[0.985] disabled:opacity-45 disabled:cursor-not-allowed',
    accent:
      'bg-[var(--color-accent-primary)] text-white hover:bg-[var(--color-accent-primary-hover)] border border-transparent shadow-xs active:scale-[0.985] disabled:opacity-45 disabled:cursor-not-allowed',
    secondary:
      'bg-[var(--color-bg-card)] text-[var(--color-text-primary)] border border-[var(--color-border-default)] hover:bg-[var(--color-bg-secondary)] hover:border-[var(--color-border-strong)] active:scale-[0.985] disabled:opacity-45 disabled:cursor-not-allowed',
    ghost:
      'bg-transparent text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-secondary)] active:scale-[0.985] disabled:opacity-45 disabled:cursor-not-allowed border border-transparent',
    danger:
      'bg-rose-500/10 text-rose-700 dark:text-rose-400 border border-rose-500/20 hover:bg-rose-500/15 active:scale-[0.985] disabled:opacity-45 disabled:cursor-not-allowed',
  };

  const sizeStyles = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2 text-[13px]',
    lg: 'px-5 py-2.5 text-sm',
  };

  const classes = `${baseStyles} ${variantStyles[variant] || variantStyles.primary} ${sizeStyles[size] || sizeStyles.md} ${className}`;

  const content = (
    <>
      {loading && (
        <svg className="animate-spin w-3.5 h-3.5" viewBox="0 0 24 24" fill="none">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3.5" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
      )}
      {children}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} id={id} {...props}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} id={id} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button className={classes} disabled={disabled || loading} id={id} {...props}>
      {content}
    </button>
  );
}
