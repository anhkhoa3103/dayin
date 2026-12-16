import { useT } from '@/i18n/context';
import { TIMELINE } from '@/constants/timeline';
import { findItem } from '@/utils/menu';
import Container from '@/components/ui/Container';
import SectionTitle from '@/components/ui/SectionTitle';
import EncausticStrip from '@/components/ui/EncausticStrip';
import Reveal from '@/components/ui/Reveal';

/** Vertical timeline on mobile, horizontal from md up. */
export default function DayTimeline({ items }) {
  const t = useT();

  return (
    <section aria-labelledby="day-title" className="bg-dayin-mist">
      <EncausticStrip />
      <Container className="py-20 md:py-28">
        <SectionTitle
          id="day-title"
          eyebrow={t('day.eyebrow')}
          title={t('day.title')}
          align="center"
        />
        <ol className="relative mt-14 grid gap-10 border-l-2 border-dayin-sage pl-8 md:grid-cols-5 md:gap-6 md:border-l-0 md:border-t-2 md:pl-0 md:pt-10">
          {TIMELINE.map((step, i) => {
            const Icon = step.icon;
            const item = items ? findItem(items, step.itemId) : null;
            return (
              <Reveal as="li" key={step.key} delay={i * 0.08} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[51px] top-0 flex h-10 w-10 items-center justify-center rounded-full bg-dayin-green text-dayin-cream md:-top-[59px] md:left-0"
                >
                  <Icon className="h-5 w-5" strokeWidth={1.5} />
                </span>
                <p className="font-heading text-2xl font-bold text-dayin-green">
                  <time>{step.time}</time>
                </p>
                <h3 className="mt-1 text-lg lowercase text-dayin-ink">
                  {t(`day.items.${step.key}.title`)}
                </h3>
                <p className="mt-2 text-base">{t(`day.items.${step.key}.desc`)}</p>
                {item && (
                  <p className="mt-3 text-sm">
                    <span className="lowercase text-dayin-cognac">{t('day.suggest')}</span>{' '}
                    <span className="font-semibold text-dayin-green">{item.name}</span>
                  </p>
                )}
              </Reveal>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
