import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useLang } from '@/i18n/context';
import { getMenu } from '@/services/menuService';
import { getMoods } from '@/services/moodService';
import useService from '@/hooks/useService';
import useReducedMotion from '@/hooks/useReducedMotion';
import pick from '@/utils/pick';
import { byCategory } from '@/utils/menu';
import Seo from '@/components/layout/Seo';
import PageHeader from '@/components/layout/PageHeader';
import Container from '@/components/ui/Container';
import SectionTitle from '@/components/ui/SectionTitle';
import SubwayTilePattern from '@/components/ui/SubwayTilePattern';
import WindowFrame from '@/components/ui/WindowFrame';
import Image from '@/components/ui/Image';
import CategoryCard from '@/components/menu/CategoryCard';
import CeremonialMatcha from '@/components/menu/CeremonialMatcha';
import Lightbox from '@/components/space/Lightbox';

const DRINK_CATEGORIES = ['coffee', 'tea', 'cold-brew', 'chocolate', 'kombucha'];

/**
 * The full menu, transcribed from the café's paper menu (menu.json).
 * `?mood=<id>` (from the home Mood Menu) highlights and scrolls to that mood's drink.
 */
export default function Menu() {
  const { t, lang } = useLang();
  const menu = useService(getMenu);
  const moods = useService(getMoods) ?? [];
  const reduced = useReducedMotion();
  const [params] = useSearchParams();
  const [page, setPage] = useState(null);

  const mood = moods.find((m) => m.id === params.get('mood')) ?? null;
  const highlightId = mood?.drinkId ?? null;
  const highlightFor = (item) =>
    item.id === highlightId ? t('menu.moodPick', { mood: pick(mood.label, lang) }) : null;

  useEffect(() => {
    if (!highlightId || !menu) return;
    document
      .getElementById(`item-${highlightId}`)
      ?.scrollIntoView({ block: 'center', behavior: reduced ? 'auto' : 'smooth' });
  }, [highlightId, menu, reduced]);

  const category = (id) => menu?.categories.find((c) => c.id === id);
  const items = (id) => (menu ? byCategory(menu.items, id) : []);
  const pages = menu?.paperMenu ?? [];

  return (
    <>
      <Seo page="menu" />
      <PageHeader
        eyebrow={t('menu.eyebrow')}
        title={t('menu.title')}
        description={t('menu.description')}
      />

      {menu && (
        <>
          {/* Signature matcha: ceremonial grade + daily menu */}
          <section
            aria-labelledby="signature-title"
            className="relative isolate overflow-hidden bg-dayin-tile py-14 md:py-20"
          >
            <SubwayTilePattern className="-z-10" />
            <Container>
              <SectionTitle
                id="signature-title"
                eyebrow={t('menu.signatureEyebrow')}
                title={t('menu.signatureTitle')}
                description={t('menu.signatureDesc')}
              />
              <div className="mt-10 grid items-start gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
                <CategoryCard
                  category={category('ceremonial')}
                  items={items('ceremonial')}
                  highlightFor={highlightFor}
                  tone="dark"
                />
                <CategoryCard
                  category={category('matcha')}
                  items={items('matcha')}
                  highlightFor={highlightFor}
                />
              </div>
            </Container>
          </section>

          {/* Ceremonial matcha origins */}
          <section aria-labelledby="ceremonial-title" className="bg-dayin-mist py-14 md:py-20">
            <Container>
              <SectionTitle
                id="ceremonial-title"
                eyebrow={t('menu.ceremonialEyebrow')}
                title={t('menu.ceremonialTitle')}
                description={`${t('menu.ceremonialDesc')} ${pick(menu.ceremonial.note, lang)}.`}
              />
              <CeremonialMatcha ceremonial={menu.ceremonial} />
            </Container>
          </section>

          {/* Other drinks */}
          <section aria-labelledby="drinks-title" className="bg-dayin-tile py-14 md:py-20">
            <Container>
              <SectionTitle
                id="drinks-title"
                eyebrow={t('menu.drinksEyebrow')}
                title={t('menu.drinksTitle')}
              />
              <div className="mt-10 columns-1 gap-8 lg:columns-2">
                {DRINK_CATEGORIES.map((id) => (
                  <CategoryCard
                    key={id}
                    category={category(id)}
                    items={items(id)}
                    highlightFor={highlightFor}
                    className="mb-8 break-inside-avoid"
                  />
                ))}
              </div>
              <CategoryCard
                category={category('bakes-brunch')}
                items={items('bakes-brunch')}
                highlightFor={highlightFor}
                note={t('menu.bakesNote')}
              />
              <p className="mt-8 text-sm italic">{t('menu.sampleFootnote')}</p>
            </Container>
          </section>
        </>
      )}

      {pages.length > 0 && (
        <section aria-labelledby="paper-menu-title" className="bg-dayin-mist py-14 md:py-20">
          <Container>
            <SectionTitle
              id="paper-menu-title"
              eyebrow={t('menu.paperEyebrow')}
              title={t('menu.paperTitle')}
              description={t('menu.paperDesc')}
            />
            <ul className="mt-10 grid gap-6 sm:grid-cols-3">
              {pages.map((p, i) => {
                const alt = pick(p.alt, lang);
                return (
                  <li key={p.id}>
                    <button
                      type="button"
                      onClick={() => setPage(i)}
                      aria-label={t('space.openPhoto', { alt })}
                      className="block w-full rounded-window transition-shadow hover:shadow-lantern"
                    >
                      <WindowFrame aspect="4 / 3">
                        <Image
                          src={p.src}
                          alt={alt}
                          width={p.width}
                          height={p.height}
                          objectPosition="center top"
                          className="bg-dayin-tile"
                        />
                      </WindowFrame>
                    </button>
                  </li>
                );
              })}
            </ul>
          </Container>
        </section>
      )}

      <Lightbox photos={pages} index={page} onClose={() => setPage(null)} onIndex={setPage} />
    </>
  );
}
