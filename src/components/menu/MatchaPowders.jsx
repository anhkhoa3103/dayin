import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLang } from '@/i18n/context';
import { ROUTES } from '@/constants/routes';
import pick from '@/utils/pick';
import Image from '@/components/ui/Image';
import Badge from '@/components/ui/Badge';

/** First clause of the tasting notes, as a one-line hint. */
const shortNote = (notes, lang) => pick(notes, lang).split(/[;,]/)[0];

/**
 * Green band showing the ceremonial matcha powders (package photos cut from the paper menu).
 * Horizontal scroll-snap on small screens, 7 columns on large ones.
 */
export default function MatchaPowders({ ceremonial, headingLevel = 'h3' }) {
  const { t, lang } = useLang();
  if (!ceremonial?.matchas?.length) return null;
  const Heading = headingLevel;
  const recommended = new Set((ceremonial.recommendations ?? []).map((r) => r.matchaId));

  return (
    <div className="on-green relative overflow-hidden rounded-window bg-dayin-green p-6 text-dayin-cream md:p-10">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="text-sm font-medium lowercase text-dayin-lantern">
            {t('matcha.powdersEyebrow')}
          </p>
          <Heading id="matcha-powders-title" className="mt-1 text-2xl text-dayin-cream md:text-3xl">
            {t('matcha.powdersTitle')}
          </Heading>
          <p className="mt-2 text-base">{t('matcha.powdersDesc')}</p>
          {ceremonial.note && (
            <p className="mt-1 text-sm italic text-dayin-mist">{pick(ceremonial.note, lang)}</p>
          )}
        </div>
        <Link
          to={ROUTES.menu}
          className="inline-flex shrink-0 items-center gap-2 font-semibold text-dayin-lantern underline-offset-4 hover:underline"
        >
          {t('matcha.powdersLink')}
          <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </Link>
      </div>

      <ul
        aria-labelledby="matcha-powders-title"
        className="-mx-6 mt-8 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 pb-2 md:-mx-10 md:scroll-px-10 md:px-10 lg:mx-0 lg:grid lg:grid-cols-7 lg:overflow-visible lg:px-0 lg:pb-0"
      >
        {ceremonial.matchas.map((m) => (
          <li key={m.id} className="w-40 shrink-0 snap-start lg:w-auto">
            <article className="relative flex h-full flex-col items-center rounded-window bg-dayin-tile px-3 pb-4 pt-9 text-center text-dayin-ink shadow-window">
              {recommended.has(m.id) && (
                <Badge
                  variant="must-try"
                  className="absolute left-1/2 top-2.5 -translate-x-1/2 whitespace-nowrap"
                >
                  {t('badge.must-try')}
                </Badge>
              )}
              <div className="flex h-28 w-full items-center justify-center">
                <Image
                  src={m.image}
                  alt={`${m.name}, ${m.producer}`}
                  width="160"
                  height="200"
                  fit="contain"
                  fallbackIcon="Leaf"
                />
              </div>
              <h4 className="mt-3 font-heading text-sm font-bold uppercase leading-tight tracking-wide text-dayin-green">
                {m.name}
              </h4>
              <p className="text-xs italic text-dayin-green">{m.producer}</p>
              <p className="mt-2 text-xs leading-snug">{shortNote(m.notes, lang)}</p>
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}
