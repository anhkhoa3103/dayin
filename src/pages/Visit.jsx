import { Clock, MapPin, Phone } from 'lucide-react';
import { useLang } from '@/i18n/context';
import { getSite } from '@/services/siteService';
import useService from '@/hooks/useService';
import { AMENITIES } from '@/constants/amenities';
import { IMAGES } from '@/utils/assets';
import { embedMapUrl, telUrl } from '@/utils/mapsUrl';
import { cafeJsonLd } from '@/utils/jsonLd';
import pick from '@/utils/pick';
import Seo from '@/components/layout/Seo';
import PageHeader from '@/components/layout/PageHeader';
import Container from '@/components/ui/Container';
import SectionTitle from '@/components/ui/SectionTitle';
import WindowFrame from '@/components/ui/WindowFrame';
import Image from '@/components/ui/Image';
import ContactActions from '@/components/visit/ContactActions';
import OpenStatusBadge from '@/components/visit/OpenStatusBadge';

function InfoRow({ icon: Icon, label, children }) {
  return (
    <div className="flex gap-4">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-dayin-mist text-dayin-green">
        <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.5} />
      </span>
      <div>
        <h2 className="font-heading text-lg text-dayin-green">{label}</h2>
        <div className="mt-1">{children}</div>
      </div>
    </div>
  );
}

export default function Visit() {
  const { t, lang } = useLang();
  const site = useService(getSite);

  return (
    <>
      <Seo page="visit" jsonLd={site ? cafeJsonLd(site, window.location.origin, lang) : null} />
      <PageHeader
        eyebrow={t('visit.eyebrow')}
        title={t('visit.pageTitle')}
        description={t('visit.pageDescription')}
      />
      {site && (
        <>
          <Container className="grid gap-12 py-12 md:py-16 lg:grid-cols-2 lg:gap-20">
            <div className="space-y-8">
              <InfoRow icon={MapPin} label={t('visit.address')}>
                <address className="not-italic">{site.address}</address>
                <p className="mt-2 text-base italic text-dayin-green">
                  {t('visit.howToFindText', { text: pick(site.wayfinding, lang) })}
                </p>
              </InfoRow>
              <InfoRow icon={Clock} label={t('visit.hours')}>
                <p>{t('common.dailyHours', { open: site.hours.open, close: site.hours.close })}</p>
                <OpenStatusBadge hours={site.hours} className="mt-2" />
              </InfoRow>
              <InfoRow icon={Phone} label={t('visit.phone')}>
                <p>
                  <a href={telUrl(site.phone)} className="text-dayin-cognac hover:underline">
                    {site.phone}
                  </a>
                  {site.phoneAlt && (
                    <>
                      {' · '}
                      <a href={telUrl(site.phoneAlt)} className="text-dayin-cognac hover:underline">
                        {site.phoneAlt}
                      </a>
                    </>
                  )}
                </p>
              </InfoRow>
              <ContactActions site={site} />
            </div>
            <WindowFrame panes={2} aspect="4 / 3" glow>
              <Image
                src={IMAGES.storefront}
                alt={t('alt.storefront')}
                width="1200"
                height="900"
                fallbackIcon="Leaf"
              />
            </WindowFrame>
          </Container>

          <Container className="pb-12 md:pb-16">
            <WindowFrame aspect="16 / 9">
              <iframe
                title={t('visit.mapTitle')}
                src={embedMapUrl(site.lat, site.lng)}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
              />
            </WindowFrame>
          </Container>

          <section aria-labelledby="amenities-title" className="bg-dayin-mist py-16 md:py-20">
            <Container>
              <SectionTitle
                id="amenities-title"
                eyebrow={t('visit.amenities')}
                title={t('visit.amenitiesTitle')}
              />
              <ul className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-4">
                {site.amenities.map((id) => {
                  const a = AMENITIES[id];
                  if (!a) return null;
                  const Icon = a.icon;
                  return (
                    <li key={id} className="flex items-center gap-3">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-dayin-green text-dayin-cream">
                        <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.5} />
                      </span>
                      <span className="text-base">{pick(a.label, lang)}</span>
                    </li>
                  );
                })}
              </ul>
            </Container>
          </section>
        </>
      )}
    </>
  );
}
