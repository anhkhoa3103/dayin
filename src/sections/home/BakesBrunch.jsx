import { useLang } from '@/i18n/context';
import pick from '@/utils/pick';
import formatPrice from '@/utils/formatPrice';
import { byCategory } from '@/utils/menu';
import Container from '@/components/ui/Container';
import SectionTitle from '@/components/ui/SectionTitle';
import WindowFrame from '@/components/ui/WindowFrame';
import Image from '@/components/ui/Image';
import Badge from '@/components/ui/Badge';
import Reveal from '@/components/ui/Reveal';

const HERO_ITEM = 'sourdough-cinnamon-bun';

export default function BakesBrunch({ site, items }) {
  const { t, lang } = useLang();
  const bakes = items ? byCategory(items, 'bakes-brunch') : [];
  const bun = bakes.find((i) => i.id === HERO_ITEM);
  const others = bakes.filter((i) => i.id !== HERO_ITEM);
  const showCredit = Boolean(site?.showPartnerCredit && bun?.partner);

  return (
    <section aria-labelledby="bakes-title" className="bg-dayin-tile py-20 md:py-28">
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal className="mx-auto w-full max-w-lg">
          {bun && (
            <figure>
              <WindowFrame aspect="4 / 5" glow panes={2}>
                <Image
                  src={bun.image}
                  alt={bun.name}
                  width="800"
                  height="1000"
                  fallbackIcon="Croissant"
                  fallbackTone="sage"
                />
              </WindowFrame>
              <figcaption className="mt-5 flex flex-wrap items-center gap-3">
                <span className="font-heading text-2xl font-bold text-dayin-green">{bun.name}</span>
                <span className="font-semibold">{formatPrice(bun.price, lang)}</span>
                {bun.tags.includes('signature') && (
                  <Badge variant="signature">{t('badge.signature')}</Badge>
                )}
              </figcaption>
              {showCredit && (
                <p className="mt-2 text-sm text-dayin-ink">
                  {t('bakes.partner', { partner: `@${bun.partner}` })}
                </p>
              )}
            </figure>
          )}
        </Reveal>

        <div>
          <SectionTitle
            id="bakes-title"
            eyebrow={t('bakes.eyebrow')}
            title={t('bakes.title')}
            description={t('bakes.description')}
          />
          <ul className="mt-10 divide-y divide-dayin-oak/60 border-y border-dayin-oak/60">
            {others.map((item) => (
              <li key={item.id} className="flex items-baseline justify-between gap-6 py-4">
                <div>
                  <h3 className="text-lg text-dayin-green">{item.name}</h3>
                  <p className="text-base">{pick(item.description, lang)}</p>
                </div>
                <span className="shrink-0 font-semibold">{formatPrice(item.price, lang)}</span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
