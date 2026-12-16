import { Link } from 'react-router-dom';

const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-body font-semibold ' +
  'transition-[box-shadow,background-color,color,border-color] duration-300 ' +
  'hover:shadow-lantern disabled:pointer-events-none disabled:opacity-60';

const variants = {
  // tile on cognac: 5.6:1
  primary: 'bg-dayin-cognac text-dayin-tile hover:bg-dayin-cognac/90',
  // cream on green / transparent over dark hero overlay
  'outline-cream': 'border-2 border-dayin-cream text-dayin-cream hover:bg-dayin-cream/10',
  // green on tile: 6.9:1
  'outline-green': 'border-2 border-dayin-green text-dayin-green hover:bg-dayin-green/5',
  solid: 'bg-dayin-green text-dayin-cream hover:bg-dayin-green/90',
};

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
};

/**
 * Renders a router Link (`to`), an external anchor (`href`) or a <button>.
 */
export default function Button({
  to,
  href,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  className = '',
  children,
  ...rest
}) {
  const cls = `${base} ${variants[variant]} ${sizes[size]} ${className}`;
  const content = (
    <>
      {Icon && <Icon aria-hidden="true" className="h-[1.1em] w-[1.1em]" strokeWidth={1.75} />}
      {children}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={cls} {...rest}>
        {content}
      </Link>
    );
  }
  if (href) {
    const external = /^https?:/.test(href);
    return (
      <a
        href={href}
        className={cls}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...rest}
      >
        {content}
      </a>
    );
  }
  return (
    <button type="button" className={cls} {...rest}>
      {content}
    </button>
  );
}
