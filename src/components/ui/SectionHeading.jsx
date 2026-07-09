import Badge from './Badge';

/**
 * Consistent section heading with optional badge, title, and description.
 * @param {object} props
 * @param {string} [props.badge]
 * @param {string} props.title
 * @param {string} [props.description]
 * @param {'left'|'center'} [props.align='center']
 */
export default function SectionHeading({
  badge,
  title,
  description,
  align = 'center',
  className = '',
}) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div className={`max-w-3xl ${alignClass} ${className}`}>
      {badge && (
        <Badge variant="indigo" className="mb-4">
          {badge}
        </Badge>
      )}
      <h2 className="text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-lg text-navy-600 leading-relaxed">{description}</p>
      )}
    </div>
  );
}
