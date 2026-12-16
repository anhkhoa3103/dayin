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
 * Suggested drink for the chosen mood as a stacked card, crossfading between moods.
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
        <motion.article key={mood.id} {...fade} className="mx-auto w-full max-w-sm">
          <WindowFrame panes={2} aspect="1 / 1" glow>
            <Image
              src={item?.image}
              alt={item?.name ?? pick(mood.label, lang)}
              width="640"
              height="640"
              fallbackIcon="CupSoda"
            />
          </WindowFrame>
          <div className="mt-6">
            <p className="text-sm font-medium lowercase text-dayin-lantern">
              {t('mood.suggestion')} · {pick(mood.label, lang).toLowerCase()}
            </p>
            {item && <h3 className="mt-1 text-3xl text-dayin-cream">{item.name}</h3>}
            <p className="mt-3 text-base italic text-dayin-cream md:text-lg">
              <span aria-hidden="true">“</span>
              {pick(mood.line, lang)}
              <span aria-hidden="true">”</span>
            </p>
            <Button to={menuMoodUrl(mood.id)} icon={ArrowRight} size="sm" className="mt-5">
              {t('mood.viewInMenu')}
            </Button>
          </div>
        </motion.article>
      </AnimatePresence>
    </div>
  );
}
