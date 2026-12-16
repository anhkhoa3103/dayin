export default function Container({ as: Tag = 'div', className = '', children, ...rest }) {
  return (
    <Tag className={`mx-auto w-full max-w-7xl px-5 md:px-8 ${className}`} {...rest}>
      {children}
    </Tag>
  );
}
