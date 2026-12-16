import { Link } from 'react-router-dom';
import { ArrowRight, Clock, MapPin } from 'lucide-react';
import { useLang } from '@/i18n/context';
import { ROUTES } from '@/constants/routes';
import { embedMapUrl } from '@/utils/mapsUrl';
import { IMAGES } from '@/utils/assets';
import pick from '@/utils/pick';
import Container from '@/components/ui/Container';
import SectionTitle from '@/components/ui/SectionTitle';
import WindowFrame from '@/components/ui/WindowFrame';
import Image from '@/components/ui/Image';
import Reveal from '@/components/ui/Reveal';
import ContactActions from '@/components/visit/ContactActions';
import OpenStatusBadge from '@/components/visit/OpenStatusBadge';

export default function VisitPreview({ site }) {
  const { t, lang } = useLang();
  if (!site) return null;

  return (
    <section aria-labelledby="visit-title" className="bg-dayin-tile py-20 md:py-28">
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <WindowFrame panes={2} aspect="4 / 3" glow>
            <Image
              src={IMAGES.storefront}
              alt={t('alt.storefront')}
              width="1200"
              height="900"
              fallbackIcon="Leaf"
            />
          </WindowFrame>
        </Reveal>
        <div>
          <SectionTitle id="visit-title" eyebrow={t('visit.eyebrow')} title={t('visit.title')} />
          <dl className="mt-8 space-y-5">
            <div className="flex gap-4">
              <dt>
                <MapPin aria-hidden="true" className="mt-1 h-5 w-5 text-dayin-green" />
                <span className="sr-only">{t('visit.address')}</span>
              </dt>
              <dd>
                {site.address}
                <span className="mt-1 block text-base italic text-dayin-green">
                  {pick(site.wayfinding, lang)}
                </span>
              </dd>
            </div>
            <div className="flex gap-4">
              <dt>
                <Clock aria-hidden="true" className="mt-1 h-5 w-5 text-dayin-green" />
                <span className="sr-only">{t('visit.hours')}</span>
              </dt>
              <dd className="flex flex-wrap items-center gap-3">
                {t('common.dailyHours', { open: site.hours.open, close: site.hours.close })}
                <OpenStatusBadge hours={site.hours} />
              </dd>
            </div>
          </dl>
          <ContactActions site={site} className="mt-8" />
          <Link
            to={ROUTES.visit}
            className="mt-6 inline-flex items-center gap-2 font-semibold text-dayin-cognac underline-offset-4 hover:underline"
          >
            {t('visit.more')}
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </Container>

      {/* Map right under "ghé quán", so the address and the way there sit together. */}
      <Container className="mt-12 md:mt-16">
        <Reveal>
          <WindowFrame aspectClassName="aspect-[4/3] sm:aspect-video lg:aspect-[21/9]">
            <iframe
              title={t('visit.mapTitle')}
              src={embedMapUrl(site.lat, site.lng)}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full border-0"
            />
          </WindowFrame>
        </Reveal>
      </Container>
    </section>
  );
}
