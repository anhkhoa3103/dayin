import { Smile, PartyPopper, CloudRain, Wind, Flame, Compass } from 'lucide-react';

// Placeholder line icons until the café's own mood line-art arrives
// (public/images/moods/*.svg). Never redraw or imitate the café's characters.
const icons = { Smile, PartyPopper, CloudRain, Wind, Flame, Compass };

const sizes = {
  xs: { box: 'h-7 w-7', icon: 'h-4 w-4' },
  sm: { box: 'h-12 w-12', icon: 'h-6 w-6' },
  md: { box: 'h-16 w-16', icon: 'h-8 w-8' },
  lg: { box: 'h-28 w-28', icon: 'h-14 w-14' },
  // Grows with the viewport: compact on phones, md-sized from the md breakpoint.
  fluid: { box: 'h-9 w-9 sm:h-14 sm:w-14 md:h-16 md:w-16', icon: 'h-6 w-6 md:h-8 md:w-8' },
};

/**
 * `src`: real line-art SVG (takes precedence). `icon`: lucide placeholder name.
 * Decorative by default; pass `label` to expose it to assistive tech.
 */
export default function MoodIcon({ icon = 'Smile', src, label, size = 'md', className = '' }) {
  const s = sizes[size] ?? sizes.md;
  const a11y = label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true };

  if (src) {
    return (
      <span
        className={`inline-flex items-center justify-center rounded-full bg-dayin-green ${s.box} ${className}`}
        {...a11y}
      >
        <img src={src} alt="" className="h-3/4 w-3/4 object-contain" />
      </span>
    );
  }

  const Icon = icons[icon] ?? Smile;
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full bg-dayin-green text-dayin-cream ${s.box} ${className}`}
      {...a11y}
    >
      <Icon aria-hidden="true" className={s.icon} strokeWidth={1.25} />
    </span>
  );
}
