import { useState } from 'react';
import { MapPin } from 'lucide-react';
import { useLang } from '@/i18n/context';
import { ROUTES } from '@/constants/routes';
import pick from '@/utils/pick';
import { findItem } from '@/utils/menu';
import { directionsUrl } from '@/utils/mapsUrl';
import { hasAsset, IMAGES } from '@/utils/assets';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';
import Image from '@/components/ui/Image';
import MoodPicker from '@/components/mood/MoodPicker';
import MoodResult from '@/components/mood/MoodResult';
import OpenStatusBadge from '@/components/visit/OpenStatusBadge';

const DEFAULT_MOOD = 'happy';

/**
 * Home hero = the day·in Mood Menu (the café's signature).
 * Left: slogan, CTAs, open status, then "how are you feeling today?" + mood picker.
 * Right: the suggested drink card. Backdrop: the mood mural wall, dimmed.
 */
export default function MoodHero({ site, moods, items }) {
  const { t, lang } = useLang();
  const [moodId, setMoodId] = useState(DEFAULT_MOOD);
  const ready = Boolean(site && moods?.length);
  const mood = ready ? (moods.find((m) => m.id === moodId) ?? moods[0]) : null;
  const item = mood && items ? findItem(items, mood.drinkId) : null;

  return (
    <section
      aria-labelledby="hero-title"
      className="on-green relative isolate flex min-h-[100svh] items-center overflow-hidden bg-dayin-green pb-12 pt-24 text-dayin-cream sm:pb-16 sm:pt-28 md:pb-20 md:pt-32"
    >
      {hasAsset(IMAGES.mural) && (
        <div aria-hidden="true" className="absolute inset-0 -z-20 opacity-30">
          <Image src={IMAGES.mural} alt="" width="823" height="362" priority />
        </div>
      )}
      {/* Darker behind the text (left / top), lets the mural show behind the drink card. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-dayin-green via-dayin-green/90 to-dayin-green/80 lg:bg-gradient-to-r lg:from-dayin-green lg:via-dayin-green/90 lg:to-dayin-green/50"
      />

      {ready && (
        <Container className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,21rem)] lg:gap-12 xl:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] xl:gap-16">
          <div>
            <p className="text-sm font-medium lowercase text-dayin-lantern md:text-base">
              {t('common.eyebrow')}
            </p>
            <h1 id="hero-title" className="mt-3 text-h1 text-dayin-cream">
              {pick(site.slogan, lang)}
            </h1>
            <p className="mt-3 text-lg italic sm:mt-4 md:text-xl">{pick(site.subline, lang)}</p>
            <p className="mt-2 max-w-xl text-base">{pick(site.bio, lang)}</p>

            <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8">
              <Button to={ROUTES.menu}>{t('hero.viewMenu')}</Button>
              <Button
                href={directionsUrl(site.lat, site.lng)}
                variant="outline-cream"
                icon={MapPin}
              >
                {t('common.directions')}
              </Button>
            </div>
            <OpenStatusBadge hours={site.hours} className="mt-5 ring-1 ring-dayin-cream/30" />

            <div className="mt-8 border-t border-dayin-cream/20 pt-6 sm:mt-12 sm:pt-8">
              <p className="text-sm font-medium lowercase text-dayin-lantern">
                {t('mood.eyebrow')}
              </p>
              <h2
                id="mood-title"
                className="mb-4 mt-1 text-2xl text-dayin-cream sm:mb-5 md:text-3xl"
              >
                {t('mood.title')}
              </h2>
              <MoodPicker moods={moods} value={mood.id} onChange={setMoodId} />
            </div>
          </div>

          <MoodResult mood={mood} item={item} />
        </Container>
      )}
    </section>
  );
}
