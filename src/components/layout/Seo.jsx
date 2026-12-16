import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { useLang } from '@/i18n/context';
import { IMAGES } from '@/utils/assets';

const SITE_NAME = 'day·in cafe & brunch';
const OG_IMAGE = IMAGES.hero;

/**
 * Per-page title/description (from i18n `seo.<page>`), Open Graph and optional JSON-LD.
 */
export default function Seo({ page, jsonLd, noindex = false }) {
  const { t, lang } = useLang();
  const { pathname } = useLocation();
  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  const rawTitle = t(`seo.${page}.title`);
  const title = page === 'home' ? rawTitle : `${rawTitle} · ${SITE_NAME}`;
  const description = t(`seo.${page}.description`);
  const url = `${origin}${pathname}`;

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      {noindex && <meta name="robots" content="noindex" />}
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content={lang === 'en' ? 'en_US' : 'vi_VN'} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={`${origin}${OG_IMAGE}`} />
      <meta name="twitter:card" content="summary_large_image" />
      {jsonLd && <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>}
    </Helmet>
  );
}
