import { useRef } from 'react';
import { useLang } from '@/i18n/context';
import pick from '@/utils/pick';
import MoodIcon from './MoodIcon';

/**
 * Radiogroup of moods with roving tabindex.
 * Arrow keys move + select, Home/End jump. Phones: a 5-column grid that always fits;
 * from md: a wrapping row of fixed-width buttons.
 * `align`: "start" | "center" (from md up).
 */
export default function MoodPicker({ moods, value, onChange, align = 'start' }) {
  const { t, lang } = useLang();
  const refs = useRef([]);
  const selectedIndex = Math.max(
    0,
    moods.findIndex((m) => m.id === value),
  );

  const select = (index) => {
    const next = (index + moods.length) % moods.length;
    onChange(moods[next].id);
    refs.current[next]?.focus();
  };

  const onKeyDown = (e) => {
    const keys = {
      ArrowRight: selectedIndex + 1,
      ArrowDown: selectedIndex + 1,
      ArrowLeft: selectedIndex - 1,
      ArrowUp: selectedIndex - 1,
      Home: 0,
      End: moods.length - 1,
    };
    if (!(e.key in keys)) return;
    e.preventDefault();
    select(keys[e.key]);
  };

  return (
    <div
      role="radiogroup"
      aria-label={t('mood.groupLabel')}
      className={`grid grid-cols-5 gap-1.5 sm:gap-3 md:flex md:flex-wrap ${
        align === 'center' ? 'md:justify-center' : ''
      }`}
    >
      {moods.map((m, i) => {
        const checked = i === selectedIndex;
        return (
          <button
            key={m.id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="radio"
            aria-checked={checked}
            tabIndex={checked ? 0 : -1}
            onClick={() => onChange(m.id)}
            onKeyDown={onKeyDown}
            className={`group flex min-w-0 flex-col items-center gap-1.5 rounded-xl border-2 px-0.5 py-2.5 transition-[box-shadow,border-color,background-color] duration-300 sm:gap-2 md:w-[6.5rem] md:rounded-2xl md:px-2 md:py-3 lg:w-24 xl:w-[6.5rem] ${
              checked
                ? 'border-dayin-lantern bg-dayin-cream/10 shadow-lantern'
                : 'border-dayin-cream/25 hover:border-dayin-cream/60'
            }`}
          >
            <MoodIcon
              icon={m.icon}
              src={m.image}
              size="fluid"
              className="ring-2 ring-dayin-cream/40"
            />
            <span className="text-center font-heading text-[0.6875rem] font-bold leading-tight text-dayin-cream [overflow-wrap:anywhere] sm:text-sm md:text-base">
              {pick(m.label, lang)}
            </span>
          </button>
        );
      })}
    </div>
  );
}
