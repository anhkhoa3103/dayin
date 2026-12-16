import { useLang } from '@/i18n/context';
import { getSite } from '@/services/siteService';
import useService from '@/hooks/useService';
import pick from '@/utils/pick';
import { telUrl } from '@/utils/mapsUrl';
import Logo from '@/components/brand/Logo';
import Container from '@/components/ui/Container';
import EncausticStrip from '@/components/ui/EncausticStrip';
import SocialLinks from './SocialLinks';

export default function Footer() {
  const { t, lang } = useLang();
  const site = useService(getSite);

  return (
    <footer className="on-green bg-dayin-green text-dayin-cream">
      <EncausticStrip height={12} />
      {site && (
        <Container className="grid gap-10 py-14 md:grid-cols-3">
          <div>
            <Logo variant="on-green" className="h-16" />
            <p className="mt-4 font-heading text-xl font-bold">{pick(site.slogan, lang)}</p>
            <p className="mt-2 text-base">{pick(site.bio, lang)}</p>
          </div>

          <div className="space-y-5 text-base">
            <div>
              <h2 className="font-heading text-lg">{t('visit.address')}</h2>
              <address className="mt-1 not-italic">{site.address}</address>
            </div>
            <div>
              <h2 className="font-heading text-lg">{t('footer.hours')}</h2>
              <p className="mt-1">
                {t('common.dailyHours', { open: site.hours.open, close: site.hours.close })}
              </p>
            </div>
          </div>

          <div className="space-y-5 text-base">
            <div>
              <h2 className="font-heading text-lg">{t('footer.contact')}</h2>
              <p className="mt-1">
                <a href={telUrl(site.phone)} className="hover:underline">
                  {site.phone}
                </a>
                {site.phoneAlt && (
                  <>
                    {' · '}
                    <a href={telUrl(site.phoneAlt)} className="hover:underline">
                      {site.phoneAlt}
                    </a>
                  </>
                )}
              </p>
            </div>
            <div>
              <h2 className="font-heading text-lg">{t('footer.follow')}</h2>
              <SocialLinks social={site.social} className="mt-3" />
            </div>
          </div>
        </Container>
      )}
      <Container className="border-t border-dayin-cream/20 py-6 text-sm">
        <p>{t('footer.rights', { year: new Date().getFullYear() })}</p>
      </Container>
    </footer>
  );
}
