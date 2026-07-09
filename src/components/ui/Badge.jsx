const variants = {
  indigo: 'bg-indigo-50 text-indigo-700 ring-indigo-200',
  accent: 'bg-accent-50 text-accent-700 ring-accent-200',
  navy: 'bg-navy-50 text-navy-700 ring-navy-200',
  white: 'bg-white/10 text-white ring-white/20',
};

/**
 * Small label badge for section tags and highlights.
 * @param {object} props
 * @param {'indigo'|'accent'|'navy'|'white'} [props.variant='indigo']
 * @param {React.ReactNode} props.children
 */
export default function Badge({ variant = 'indigo', className = '', children }) {
  return (
    <span
      className={[
        'inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide ring-1 ring-inset',
        variants[variant],
        className,
      ].join(' ')}
    >
      {children}
    </span>
  );
}
