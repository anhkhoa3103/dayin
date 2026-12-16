import { useLang } from '@/i18n/context';
import pick from '@/utils/pick';
import Badge from '@/components/ui/Badge';
import Image from '@/components/ui/Image';

/** The 7 ceremonial matchas (from the paper menu) + the café's two recommendations. */
export default function CeremonialMatcha({ ceremonial }) {
  const { t, lang } = useLang();
  if (!ceremonial) return null;
  const byId = Object.fromEntries(ceremonial.matchas.map((m) => [m.id, m]));

  return (
    <>
      <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {ceremonial.matchas.map((m, i) => (
          <li
            key={m.id}
            className="relative rounded-window bg-dayin-tile p-6 pt-8 shadow-window ring-1 ring-dayin-oak/50"
          >
            <span
              aria-hidden="true"
              className="absolute -left-2 -top-3 flex h-9 w-9 items-center justify-center rounded-full bg-dayin-green font-heading font-bold text-dayin-cream"
            >
              {i + 1}
            </span>
            <div className="float-right ml-3 h-24 w-20">
              <Image
                src={m.image}
                alt=""
                width="80"
                height="96"
                fit="contain"
                fallbackIcon="Leaf"
              />
            </div>
            <h3 className="font-heading text-xl font-bold uppercase tracking-wide text-dayin-green">
              <span className="sr-only">{i + 1}. </span>
              {m.name}
            </h3>
            <p className="text-sm italic text-dayin-green">{m.producer}</p>
            <p className="mt-3 text-sm">
              <span className="font-semibold">{t('menu.options')}</span> {m.options.join(' · ')}
            </p>
            <p className="mt-3 text-base">{pick(m.notes, lang)}</p>
          </li>
        ))}
      </ol>

      <div className="mt-14">
        <h3 className="flex flex-wrap items-center gap-3 font-heading text-2xl font-bold text-dayin-green md:text-3xl">
          {t('menu.recommendTitle')}
          <Badge variant="must-try">{t('badge.must-try')}</Badge>
        </h3>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {ceremonial.recommendations.map((r) => {
            const m = byId[r.matchaId];
            if (!m) return null;
            return (
              <article
                key={r.matchaId}
                className="on-green rounded-window bg-dayin-green p-6 text-dayin-cream md:p-8"
              >
                <p className="font-heading text-lg font-bold lowercase text-dayin-lantern">
                  {pick(r.title, lang)}
                </p>
                <h4 className="mt-3 font-heading text-2xl font-bold uppercase tracking-wide">
                  {m.name}
                </h4>
                <p className="text-sm italic">{m.producer}</p>
                <ul className="mt-4 space-y-1.5">
                  {r.points.map((p) => (
                    <li key={p.vi} className="flex gap-2 text-base">
                      <span aria-hidden="true" className="text-dayin-lantern">
                        ✦
                      </span>
                      {pick(p, lang)}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </>
  );
}
