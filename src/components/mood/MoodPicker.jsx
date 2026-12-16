import { useRef } from 'react';
import { useLang } from '@/i18n/context';
import pick from '@/utils/pick';
import MoodIcon from './MoodIcon';

/**
 * Radiogroup of moods with roving tabindex.
 * Arrow keys move + select, Home/End jump. Horizontal scroll-snap on mobile.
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
      className={`-mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 md:mx-0 md:flex-wrap md:overflow-visible md:px-0 ${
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
            className={`group flex w-24 shrink-0 snap-center flex-col items-center gap-2 rounded-2xl border-2 px-2 py-3 transition-[box-shadow,border-color,background-color] duration-300 md:w-[6.5rem] ${
              checked
                ? 'border-dayin-lantern bg-dayin-cream/10 shadow-lantern'
                : 'border-dayin-cream/25 hover:border-dayin-cream/60'
            }`}
          >
            <MoodIcon
              icon={m.icon}
              src={m.image}
              size="md"
              className="ring-2 ring-dayin-cream/40"
            />
            <span className="font-heading font-bold text-dayin-cream">{pick(m.label, lang)}</span>
          </button>
        );
      })}
    </div>
  );
}
