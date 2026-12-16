import { useId } from 'react';

/**
 * Black & white encaustic floor tile strip, used as a section divider.
 * `height` in px (12–16 recommended).
 */
export default function EncausticStrip({ height = 14, className = '' }) {
  const id = `encaustic${useId().replace(/:/g, '')}`;
  const s = height;
  const h = s / 2;
  return (
    <svg
      aria-hidden="true"
      className={`block w-full ${className}`}
      height={s}
      preserveAspectRatio="none"
    >
      <defs>
        <pattern id={id} width={s} height={s} patternUnits="userSpaceOnUse">
          <rect width={s} height={s} className="fill-dayin-ink" />
          <path d={`M${h} 1 L${s - 1} ${h} L${h} ${s - 1} L1 ${h} Z`} className="fill-dayin-tile" />
          <circle cx={h} cy={h} r={s / 7} className="fill-dayin-ink" />
          <circle cx="0" cy="0" r={s / 8} className="fill-dayin-tile" />
          <circle cx={s} cy="0" r={s / 8} className="fill-dayin-tile" />
          <circle cx="0" cy={s} r={s / 8} className="fill-dayin-tile" />
          <circle cx={s} cy={s} r={s / 8} className="fill-dayin-tile" />
        </pattern>
      </defs>
      <rect width="100%" height={s} fill={`url(#${id})`} />
    </svg>
  );
}
