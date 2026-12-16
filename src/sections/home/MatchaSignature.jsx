import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useT } from '@/i18n/context';
import { ROUTES } from '@/constants/routes';
import { byCategory } from '@/utils/menu';
import { hasAsset } from '@/utils/assets';
import Container from '@/components/ui/Container';
import SectionTitle from '@/components/ui/SectionTitle';
import SubwayTilePattern from '@/components/ui/SubwayTilePattern';
import Reveal from '@/components/ui/Reveal';
import MenuCard from '@/components/menu/MenuCard';
import MatchaPowders from '@/components/menu/MatchaPowders';

export default function MatchaSignature({ items, ceremonial }) {
  const t = useT();
  // 4 daily-menu matchas, those with a photo first (stable order otherwise).
  const matcha = items
    ? byCategory(items, 'matcha')
        .map((item, i) => ({ item, i, photo: hasAsset(item.image) ? 0 : 1 }))
        .sort((a, b) => a.photo - b.photo || a.i - b.i)
        .slice(0, 4)
        .map((x) => x.item)
    : [];

  return (
    <section
      aria-labelledby="matcha-title"
      className="relative isolate overflow-hidden bg-dayin-tile py-20 md:py-28"
    >
      <SubwayTilePattern className="-z-10" />
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionTitle
            id="matcha-title"
            eyebrow={t('matcha.eyebrow')}
            title={t('matcha.title')}
            description={t('matcha.description')}
          />
          <Link
            to={ROUTES.menu}
            className="inline-flex shrink-0 items-center gap-2 font-semibold text-dayin-cognac underline-offset-4 hover:underline"
          >
            {t('common.viewFullMenu')}
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
        <Reveal className="mt-12">
          <MatchaPowders ceremonial={ceremonial} />
        </Reveal>

        <h3 id="matcha-drinks-title" className="mt-16 text-2xl text-dayin-green md:text-3xl">
          {t('matcha.drinksTitle')}
        </h3>
        <ul
          aria-labelledby="matcha-drinks-title"
          className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4"
        >
          {matcha.map((item, i) => (
            <Reveal as="li" key={item.id} delay={i * 0.08}>
              <MenuCard item={item} as="article" headingLevel="h4" />
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
