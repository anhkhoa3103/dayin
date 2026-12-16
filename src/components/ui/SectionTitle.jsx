const tones = {
  light: { eyebrow: 'text-dayin-cognac', title: 'text-dayin-green', desc: 'text-dayin-ink' },
  dark: { eyebrow: 'text-dayin-lantern', title: 'text-dayin-cream', desc: 'text-dayin-cream' },
};

export default function SectionTitle({
  eyebrow,
  title,
  description,
  as: Tag = 'h2',
  id,
  align = 'left',
  tone = 'light',
  className = '',
}) {
  const c = tones[tone];
  const alignCls = align === 'center' ? 'mx-auto text-center' : '';
  return (
    <div className={`max-w-2xl ${alignCls} ${className}`}>
      {eyebrow && <p className={`mb-3 text-sm font-medium lowercase ${c.eyebrow}`}>{eyebrow}</p>}
      <Tag id={id} className={`${Tag === 'h1' ? 'text-h1' : 'text-h2'} ${c.title}`}>
        {title}
      </Tag>
      {description && <p className={`mt-4 ${c.desc}`}>{description}</p>}
    </div>
  );
}
