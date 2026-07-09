const colorMap = {
  indigo: 'bg-indigo-100 text-indigo-700',
  accent: 'bg-accent-100 text-accent-700',
  navy: 'bg-navy-100 text-navy-700',
};

/**
 * Initials-based avatar with no external images.
 * @param {object} props
 * @param {string} props.initials - One or two character initials
 * @param {'sm'|'md'|'lg'} [props.size='md']
 * @param {'indigo'|'accent'|'navy'} [props.color='indigo']
 */
export default function Avatar({ initials, size = 'md', color = 'indigo', className = '' }) {
  const sizes = {
    sm: 'h-8 w-8 text-xs',
    md: 'h-10 w-10 text-sm',
    lg: 'h-12 w-12 text-base',
  };

  return (
    <div
      className={[
        'inline-flex items-center justify-center rounded-full font-bold',
        sizes[size],
        colorMap[color] ?? colorMap.indigo,
        className,
      ].join(' ')}
      aria-hidden="true"
    >
      {initials}
    </div>
  );
}
