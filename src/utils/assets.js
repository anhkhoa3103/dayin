// Files present in public/images (virtual module from vite.config.js; live-updated in dev).
import publicImages from 'virtual:public-images';

const available = new Set(publicImages);

/** True if a `/images/...` path exists. Non-local URLs are assumed to exist. */
export function hasAsset(path) {
  if (!path) return false;
  if (!path.startsWith('/images/')) return true;
  return available.has(path);
}

// Photos supplied by the café (file names as delivered). See README › Asset.
export const IMAGES = {
  logoSvg: '/images/logo-dayin.svg',
  logoPng: '/images/logo-dayin.png',
  hero: '/images/goclamviec2.jpg', // interior: windows, paper lantern, green walls (1440×1799)
  storefront: '/images/mattien.jpg', // 2048×1366
  work: '/images/goclamviec1-crop.jpg', // goclamviec1.jpg with its caption cropped off (1080×1100)
  bookshelf: '/images/gockesach.png', // 705×374
  mural: '/images/main.png', // mood mural wall (823×362)
};
