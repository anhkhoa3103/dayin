const tones = {
  light: 'text-dayin-green',
  dark: 'text-dayin-cream',
};

export default function Quote({ children, cite, tone = 'light', className = '' }) {
  return (
    <figure className={`max-w-2xl ${className}`}>
      <blockquote className={`font-body text-lg italic leading-relaxed md:text-xl ${tones[tone]}`}>
        <p>
          <span aria-hidden="true">“</span>
          {children}
          <span aria-hidden="true">”</span>
        </p>
      </blockquote>
      {cite && (
        <figcaption
          className={`mt-3 text-sm lowercase ${tone === 'dark' ? 'text-dayin-cream' : 'text-dayin-ink'}`}
        >
          — {cite}
        </figcaption>
      )}
    </figure>
  );
}
