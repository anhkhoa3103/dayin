import { useId } from 'react';

/**
 * Staggered white subway tile pattern (sage lines, ~12% opacity).
 * Fills its nearest `relative` parent; put content above it.
 */
export default function SubwayTilePattern({ className = '' }) {
  const id = `subway${useId().replace(/:/g, '')}`;
  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full text-dayin-sage opacity-[0.12] ${className}`}
    >
      <defs>
        <pattern id={id} width="64" height="32" patternUnits="userSpaceOnUse">
          <path
            d="M0 0.5H64 M0 16.5H64 M0.5 0V16 M32.5 16V32"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
