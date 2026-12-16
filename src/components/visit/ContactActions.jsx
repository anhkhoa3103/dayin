import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { useT } from '@/i18n/context';
import { directionsUrl, telUrl, zaloUrl } from '@/utils/mapsUrl';
import Button from '@/components/ui/Button';

/** Call / Zalo / Directions. `tone` "light" (on tile/mist) or "dark" (on green). */
export default function ContactActions({ site, tone = 'light', className = '' }) {
  const t = useT();
  if (!site) return null;
  const outline = tone === 'dark' ? 'outline-cream' : 'outline-green';
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      <Button href={directionsUrl(site.lat, site.lng)} icon={MapPin}>
        {t('common.directions')}
      </Button>
      <Button href={telUrl(site.phone)} variant={outline} icon={Phone}>
        {t('common.call')}
      </Button>
      <Button href={zaloUrl(site.zalo)} variant={outline} icon={MessageCircle}>
        {t('common.zalo')}
      </Button>
    </div>
  );
}
