import { useState } from 'react';
import { hasAsset } from '@/utils/assets';
import ImagePlaceholder from './ImagePlaceholder';

/**
 * <img> with lazy loading by default and an ImagePlaceholder fallback
 * when `src` is empty, missing from public/images at build time, or fails to load.
 */
export default function Image({
  src,
  alt,
  width,
  height,
  priority = false,
  objectPosition,
  fit = 'cover',
  className = '',
  fallbackIcon,
  fallbackTone,
  ...rest
}) {
  // Track which src failed so a new src gets a fresh attempt.
  const [failedSrc, setFailedSrc] = useState(null);

  if (!hasAsset(src) || failedSrc === src) {
    return (
      <ImagePlaceholder icon={fallbackIcon} tone={fallbackTone} label={alt} className={className} />
    );
  }

  return (
    <img
      {...rest}
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? 'eager' : 'lazy'}
      // React 18 warns on camelCase fetchPriority; the lowercase attribute passes through.
      // eslint-disable-next-line react/no-unknown-property
      fetchpriority={priority ? 'high' : undefined}
      decoding="async"
      onError={() => setFailedSrc(src)}
      className={`h-full w-full ${fit === 'contain' ? 'object-contain' : 'object-cover'} ${className}`}
      style={objectPosition ? { objectPosition } : undefined}
    />
  );
}
