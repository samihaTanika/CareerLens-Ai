/**
 * Reusable Card primitive styled with Linear-inspired hairline borders and calibrated surfaces.
 */
export default function Card({ children, className = '', hover = false, id, ...props }) {
  return (
    <div
      className={`
        bg-[var(--color-bg-card)] border border-[var(--color-border-default)] rounded-xl
        shadow-[var(--shadow-card)] transition-all duration-150
        ${hover ? 'hover:border-[var(--color-border-strong)] hover:bg-[var(--color-bg-card-hover)] hover:shadow-[var(--shadow-card-hover)]' : ''}
        ${className}
      `}
      id={id}
      {...props}
    >
      {children}
    </div>
  );
}
