import { useLang } from '@/i18n/context';
import pick from '@/utils/pick';
import formatPrice from '@/utils/formatPrice';
import { hasAsset } from '@/utils/assets';
import Image from '@/components/ui/Image';
import Badge from '@/components/ui/Badge';

const BADGE_TAGS = ['must-try', 'signature', 'best-seller'];

/**
 * One line of the menu, styled after the paper menu: name, printed subtitle, description, price.
 * `highlight`: label shown when the row is the suggestion for the mood in ?mood=.
 * `tone` "light" (tile/white card) or "dark" (green card).
 */
export default function MenuRow({ item, headingLevel = 'h4', highlight = null, tone = 'light' }) {
  const { t, lang } = useLang();
  const Heading = headingLevel;
  const dark = tone === 'dark';
  const badges = item.tags.filter((tag) => BADGE_TAGS.includes(tag));
  const description = pick(item.description, lang);

  return (
    <li
      id={`item-${item.id}`}
      className={`flex scroll-mt-28 gap-4 py-3.5 ${
        highlight ? '-mx-3 rounded-window bg-dayin-lantern/50 px-3 ring-2 ring-dayin-lantern' : ''
      }`}
    >
      {hasAsset(item.image) && (
        <div className="h-16 w-16 shrink-0 overflow-hidden rounded-window bg-dayin-tile ring-1 ring-dayin-oak/60">
          <Image src={item.image} alt={item.name} width="64" height="64" />
        </div>
      )}
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-4">
          <Heading
            className={`font-heading text-lg font-bold leading-snug ${
              dark ? 'text-dayin-cream' : 'text-dayin-green'
            }`}
          >
            {item.name}
            {item.sample && (
              <>
                <span aria-hidden="true">*</span>
                <span className="sr-only"> {t('menu.sampleShort')}</span>
              </>
            )}
          </Heading>
          <p className={`shrink-0 font-semibold ${dark ? 'text-dayin-cream' : 'text-dayin-ink'}`}>
            {formatPrice(item.price, lang)}
          </p>
        </div>
        {item.subtitle && (
          <p className={`text-sm ${dark ? 'text-dayin-cream' : 'text-dayin-ink'}`}>
            {item.subtitle}
          </p>
        )}
        {description && (
          <p className={`mt-1 text-base ${dark ? 'text-dayin-cream' : 'text-dayin-ink'}`}>
            {description}
          </p>
        )}
        {(badges.length > 0 || highlight) && (
          <div className="mt-2 flex flex-wrap gap-2">
            {highlight && <Badge variant="signature">{highlight}</Badge>}
            {badges.map((tag) => (
              <Badge key={tag} variant={tag}>
                {t(`badge.${tag}`)}
              </Badge>
            ))}
          </div>
        )}
      </div>
    </li>
  );
}
