import LanternGlow from './LanternGlow';

/**
 * Main motif: content sits inside a thick white window frame.
 * `panes` (1 | 2 | 4) draws thin white mullions over the content.
 * `aspect` is a CSS aspect-ratio string ("4 / 3") to reserve layout space.
 * `aspectClassName` (e.g. "aspect-[4/3] md:aspect-[21/9]") replaces it when the ratio must change per breakpoint.
 */
export default function WindowFrame({
  panes = 1,
  aspect = '4 / 3',
  glow = false,
  aspectClassName,
  className = '',
  children,
}) {
  return (
    <div className={`relative isolate ${className}`}>
      {glow && <LanternGlow className="-inset-8" />}
      <div className="rounded-window bg-dayin-tile p-2.5 shadow-window ring-1 ring-dayin-ink/5 md:p-3.5">
        <div
          className={`relative overflow-hidden rounded-[3px] ${aspectClassName ?? ''}`}
          style={aspectClassName ? undefined : { aspectRatio: aspect }}
        >
          <div className="absolute inset-0 [&>*]:h-full [&>*]:w-full">{children}</div>
          {panes >= 2 && (
            <span
              aria-hidden="true"
              className="absolute inset-y-0 left-1/2 w-1.5 -translate-x-1/2 bg-dayin-tile"
            />
          )}
          {panes === 4 && (
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 bg-dayin-tile"
            />
          )}
        </div>
      </div>
    </div>
  );
}
