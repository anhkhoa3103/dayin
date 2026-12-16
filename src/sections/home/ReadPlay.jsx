import { Dices, Library, PencilLine } from 'lucide-react';
import { useT } from '@/i18n/context';
import { IMAGES } from '@/utils/assets';
import Container from '@/components/ui/Container';
import SectionTitle from '@/components/ui/SectionTitle';
import WindowFrame from '@/components/ui/WindowFrame';
import Image from '@/components/ui/Image';
import Quote from '@/components/ui/Quote';
import Reveal from '@/components/ui/Reveal';

const POINTS = [
  { key: 'shelves', icon: Library },
  { key: 'games', icon: Dices },
  { key: 'stationery', icon: PencilLine },
];

export default function ReadPlay() {
  const t = useT();

  return (
    <section aria-labelledby="read-title" className="bg-dayin-mist py-20 md:py-28">
      <Container className="grid items-center gap-12 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-20">
        <div className="order-2 lg:order-1">
          <SectionTitle id="read-title" eyebrow={t('read.eyebrow')} title={t('read.title')} />
          <Quote className="mt-6">{t('read.quote')}</Quote>
          <ul className="mt-10 grid gap-6 sm:grid-cols-3">
            {POINTS.map(({ key, icon: Icon }) => (
              <li key={key}>
                <Icon aria-hidden="true" className="h-7 w-7 text-dayin-green" strokeWidth={1.5} />
                <h3 className="mt-3 text-lg text-dayin-green">{t(`read.points.${key}.title`)}</h3>
                <p className="mt-1 text-base">{t(`read.points.${key}.desc`)}</p>
              </li>
            ))}
          </ul>
        </div>
        <Reveal className="order-1 lg:order-2">
          <WindowFrame aspect="4 / 3">
            <Image
              src={IMAGES.bookshelf}
              alt={t('alt.bookshelf')}
              width="705"
              height="374"
              fallbackIcon="Leaf"
              fallbackTone="sage"
            />
          </WindowFrame>
        </Reveal>
      </Container>
    </section>
  );
}
