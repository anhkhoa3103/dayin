import { useLang } from '@/i18n/context';
import pick from '@/utils/pick';
import MenuRow from './MenuRow';

/**
 * A menu category as a card (like a block of the paper menu).
 * `highlightFor(item)` returns a label when the item is the current mood suggestion.
 */
export default function CategoryCard({
  category,
  items,
  highlightFor = () => null,
  tone = 'light',
  note,
  className = '',
}) {
  const { lang } = useLang();
  if (!category) return null;
  const dark = tone === 'dark';
  const id = `cat-${category.id}`;
  const subtitle = note ?? (category.note ? pick(category.note, lang) : null);

  return (
    <section
      aria-labelledby={id}
      className={`rounded-window p-6 md:p-8 ${
        dark
          ? 'on-green bg-dayin-green text-dayin-cream'
          : 'bg-dayin-tile shadow-window ring-1 ring-dayin-oak/50'
      } ${className}`}
    >
      <h3
        id={id}
        className={`font-heading text-2xl font-bold uppercase tracking-wide md:text-3xl ${
          dark ? 'text-dayin-cream' : 'text-dayin-green'
        }`}
      >
        {pick(category.name, lang)}
      </h3>
      {subtitle && (
        <p
          className={`mt-1 text-sm lowercase ${dark ? 'text-dayin-lantern' : 'text-dayin-cognac'}`}
        >
          {subtitle}
        </p>
      )}
      <ul
        className={`mt-4 divide-y border-t ${
          dark
            ? 'divide-dayin-cream/20 border-dayin-cream/40'
            : 'divide-dayin-oak/40 border-dayin-green/40'
        }`}
      >
        {items.map((item) => (
          <MenuRow key={item.id} item={item} highlight={highlightFor(item)} tone={tone} />
        ))}
      </ul>
    </section>
  );
}
