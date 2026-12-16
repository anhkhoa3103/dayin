import { useLang } from '@/i18n/context';
import { getSite } from '@/services/siteService';
import { getMenu } from '@/services/menuService';
import { getMoods } from '@/services/moodService';
import useService from '@/hooks/useService';
import { cafeJsonLd } from '@/utils/jsonLd';
import Seo from '@/components/layout/Seo';
import MoodHero from '@/sections/home/MoodHero';
import MatchaSignature from '@/sections/home/MatchaSignature';
import BakesBrunch from '@/sections/home/BakesBrunch';
import DayTimeline from '@/sections/home/DayTimeline';
import WorkCorner from '@/sections/home/WorkCorner';
import ReadPlay from '@/sections/home/ReadPlay';
import VisitPreview from '@/sections/home/VisitPreview';

export default function Home() {
  const { lang } = useLang();
  const site = useService(getSite);
  const menu = useService(getMenu);
  const moods = useService(getMoods);
  const items = menu?.items;

  return (
    <>
      <Seo page="home" jsonLd={site ? cafeJsonLd(site, window.location.origin, lang) : null} />
      {/* The day·in Mood Menu is the hero: the café's signature. */}
      <MoodHero site={site} moods={moods} items={items} />
      <MatchaSignature items={items} ceremonial={menu?.ceremonial} />
      <BakesBrunch site={site} items={items} />
      <DayTimeline items={items} />
      <WorkCorner />
      <ReadPlay />
      <VisitPreview site={site} />
    </>
  );
}
