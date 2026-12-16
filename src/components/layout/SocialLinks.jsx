import { Instagram, Facebook, Music2, AtSign } from 'lucide-react';
import { useT } from '@/i18n/context';

// lucide has no TikTok / Threads marks: neutral glyphs + visible-to-AT labels.
const ICONS = { instagram: Instagram, tiktok: Music2, threads: AtSign, facebook: Facebook };

export default function SocialLinks({ social, className = '' }) {
  const t = useT();
  if (!social) return null;
  return (
    <ul className={`flex flex-wrap gap-3 ${className}`}>
      {Object.entries(social).map(([key, url]) => {
        const Icon = ICONS[key];
        if (!Icon) return null;
        return (
          <li key={key}>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${t(`social.${key}`)} @dayincafe ${t('common.opensInNewTab')}`}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-dayin-cream/40 transition-shadow hover:shadow-lantern"
            >
              <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.5} />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
