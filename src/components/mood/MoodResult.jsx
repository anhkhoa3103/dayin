import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useLang } from '@/i18n/context';
import pick from '@/utils/pick';
import { menuMoodUrl } from '@/constants/routes';
import useReducedMotion from '@/hooks/useReducedMotion';
import WindowFrame from '@/components/ui/WindowFrame';
import Image from '@/components/ui/Image';
import Button from '@/components/ui/Button';

/**
 * Suggested drink for the chosen mood, crossfading between moods.
 * Below lg: photo and text side by side (keeps the suggestion close to the picker); lg: stacked card.
 * Prices are left out on purpose: menu.json prices are samples, the paper menu is authoritative.
 */
export default function MoodResult({ mood, item, className = '' }) {
  const { t, lang } = useLang();
  const reduced = useReducedMotion();
  if (!mood) return null;

  const fade = reduced
    ? {}
    : {
        initial: { opacity: 0, y: 8 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -8 },
        transition: { duration: 0.3, ease: 'easeInOut' },
      };

  return (
    <div aria-live="polite" className={`relative ${className}`}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.article
          key={mood.id}
          {...fade}
          className="mx-auto grid w-full max-w-2xl grid-cols-[minmax(0,5fr)_minmax(0,7fr)] items-center gap-5 sm:gap-8 lg:block lg:max-w-sm"
        >
          <WindowFrame panes={2} aspect="4 / 5" glow>
            <Image
              src={item?.image}
              alt={item?.name ?? pick(mood.label, lang)}
              width="720"
              height="900"
              fallbackIcon="CupSoda"
            />
          </WindowFrame>
          <div className="lg:mt-6">
            <p className="text-sm font-medium lowercase text-dayin-lantern">
              {t('mood.suggestion')} · {pick(mood.label, lang).toLowerCase()}
            </p>
            {item && <h3 className="mt-1 text-xl text-dayin-cream sm:text-3xl">{item.name}</h3>}
            <p className="mt-2 text-sm italic text-dayin-cream sm:mt-3 sm:text-base md:text-lg">
              <span aria-hidden="true">“</span>
              {pick(mood.line, lang)}
              <span aria-hidden="true">”</span>
            </p>
            <Button to={menuMoodUrl(mood.id)} icon={ArrowRight} size="sm" className="mt-4 sm:mt-5">
              {t('mood.viewInMenu')}
            </Button>
          </div>
        </motion.article>
      </AnimatePresence>
    </div>
  );
}
