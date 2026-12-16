/**
 * Soft paper-lantern glow. Place inside a `relative` parent; it sits behind siblings.
 */
export default function LanternGlow({ className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute -z-10 rounded-full bg-dayin-lantern opacity-40 blur-3xl ${className}`}
    />
  );
}
