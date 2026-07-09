/**
 * Responsive max-width container with consistent horizontal padding.
 * @param {object} props
 * @param {'sm'|'md'|'lg'|'xl'|'full'} [props.size='lg']
 * @param {React.ReactNode} props.children
 */
export default function Container({ size = 'lg', className = '', children, as: Tag = 'div', ...props }) {
  const maxWidths = {
    sm: 'max-w-3xl',
    md: 'max-w-5xl',
    lg: 'max-w-6xl',
    xl: 'max-w-7xl',
    full: 'max-w-full',
  };

  return (
    <Tag
      className={`mx-auto w-full px-4 sm:px-6 lg:px-8 ${maxWidths[size]} ${className}`}
      {...props}
    >
      {children}
    </Tag>
  );
}
