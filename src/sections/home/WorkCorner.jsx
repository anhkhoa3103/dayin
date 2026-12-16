import { LampDesk, PlugZap, ShoppingBasket, Sofa, Wifi } from 'lucide-react';
import { useT } from '@/i18n/context';
import { IMAGES } from '@/utils/assets';
import Container from '@/components/ui/Container';
import SectionTitle from '@/components/ui/SectionTitle';
import WindowFrame from '@/components/ui/WindowFrame';
import Image from '@/components/ui/Image';
import Reveal from '@/components/ui/Reveal';

const POINTS = [
  { key: 'table', icon: LampDesk },
  { key: 'outlet', icon: PlugZap },
  { key: 'basket', icon: ShoppingBasket },
  { key: 'sofa', icon: Sofa },
  { key: 'wifi', icon: Wifi },
];

export default function WorkCorner() {
  const t = useT();

  return (
    <section aria-labelledby="work-title" className="bg-dayin-tile py-20 md:py-28">
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <WindowFrame panes={2} aspect="4 / 5">
            <Image
              src={IMAGES.work}
              alt={t('alt.work')}
              width="1080"
              height="1100"
              objectPosition="center 70%"
              fallbackIcon="Leaf"
            />
          </WindowFrame>
        </Reveal>
        <div>
          <SectionTitle
            id="work-title"
            eyebrow={t('work.eyebrow')}
            title={t('work.title')}
            description={t('work.description')}
          />
          <ul className="mt-8 space-y-4">
            {POINTS.map(({ key, icon: Icon }) => (
              <li key={key} className="flex items-center gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-dayin-mist text-dayin-green">
                  <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.5} />
                </span>
                <span>{t(`work.points.${key}`)}</span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
