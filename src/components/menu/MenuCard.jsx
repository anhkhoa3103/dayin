import { useLang } from '@/i18n/context';
import pick from '@/utils/pick';
import formatPrice from '@/utils/formatPrice';
import { fallbackIconFor } from '@/utils/menu';
import WindowFrame from '@/components/ui/WindowFrame';
import Image from '@/components/ui/Image';
import Badge from '@/components/ui/Badge';

const BADGE_TAGS = ['new', 'must-try', 'signature', 'best-seller'];

export default function MenuCard({ item, as: Tag = 'article', headingLevel = 'h3' }) {
  const { t, lang } = useLang();
  const Heading = headingLevel;
  const badges = item.tags.filter((tag) => BADGE_TAGS.includes(tag));

  return (
    <Tag className="flex h-full flex-col">
      <WindowFrame aspect="1 / 1">
        <Image
          src={item.image}
          alt={item.name}
          width="600"
          height="600"
          fallbackIcon={fallbackIconFor(item)}
        />
      </WindowFrame>
      <div className="mt-4 flex flex-1 flex-col">
        {badges.length > 0 && (
          <div className="mb-2 flex flex-wrap gap-2">
            {badges.map((tag) => (
              <Badge key={tag} variant={tag}>
                {t(`badge.${tag}`)}
              </Badge>
            ))}
          </div>
        )}
        <div className="flex items-baseline justify-between gap-3">
          <Heading className="text-xl text-dayin-green">{item.name}</Heading>
          <p className="shrink-0 font-semibold text-dayin-ink">{formatPrice(item.price, lang)}</p>
        </div>
        <p className="mt-1 text-base text-dayin-ink">{pick(item.description, lang)}</p>
      </div>
    </Tag>
  );
}
