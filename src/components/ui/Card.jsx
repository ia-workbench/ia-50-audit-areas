/**
 * Card container with optional hover elevation.
 * @param {object} props
 * @param {boolean} [props.hover=false]
 * @param {React.ReactNode} props.children
 */
export default function Card({ hover = false, className = '', children, ...props }) {
  return (
    <div
      className={[
        'rounded-2xl border border-navy-100 bg-white p-6 shadow-card',
        hover ? 'transition-shadow duration-300 hover:shadow-card-hover' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {children}
    </div>
  );
}
