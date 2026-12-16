import { hasAsset, IMAGES } from '@/utils/assets';

const ALT = 'day·in cafe & brunch';

const maskStyle = {
  maskImage: `url(${IMAGES.logoSvg})`,
  WebkitMaskImage: `url(${IMAGES.logoSvg})`,
  maskSize: 'contain',
  WebkitMaskSize: 'contain',
  maskRepeat: 'no-repeat',
  WebkitMaskRepeat: 'no-repeat',
  maskPosition: 'center',
  WebkitMaskPosition: 'center',
};

/**
 * Brand logo. Never re-typeset the wordmark with a font: the "d" is hand-drawn.
 * Uses /images/logo-dayin.svg when present, else /images/logo-dayin.png.
 * - variant "on-green": image as-is (cream logo).
 * - variant "on-light": SVG recoloured green via CSS mask; PNG shown inside a green tile.
 * `className` controls size (set a height, e.g. h-10).
 */
export default function Logo({ variant = 'on-green', className = 'h-10' }) {
  if (hasAsset(IMAGES.logoSvg)) {
    if (variant === 'on-light') {
      return (
        <span
          role="img"
          aria-label={ALT}
          className={`inline-block aspect-[2/1] bg-dayin-green ${className}`}
          style={maskStyle}
        />
      );
    }
    return <img src={IMAGES.logoSvg} alt={ALT} className={`w-auto ${className}`} />;
  }

  // logo-dayin.png: cream wordmark on transparent background, cut from logo.jpg (792×296).
  const img = hasAsset(IMAGES.logoPng) ? (
    <img
      src={IMAGES.logoPng}
      alt={ALT}
      width="792"
      height="296"
      className={`w-auto ${className}`}
    />
  ) : (
    // No logo file yet: keep the space and the accessible name, draw nothing.
    <span role="img" aria-label={ALT} className={`inline-block aspect-[792/296] ${className}`} />
  );

  if (variant === 'on-light') {
    return (
      <span className="inline-flex overflow-hidden rounded-window bg-dayin-green px-3 py-2">
        {img}
      </span>
    );
  }
  return img;
}
