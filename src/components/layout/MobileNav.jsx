import { useRef } from 'react';
import { NavLink } from 'react-router-dom';
import { MapPin, X } from 'lucide-react';
import { useT } from '@/i18n/context';
import { NAV_ITEMS, ROUTES } from '@/constants/routes';
import useFocusTrap from '@/hooks/useFocusTrap';
import Logo from '@/components/brand/Logo';
import Button from '@/components/ui/Button';
import LanguageSwitch from './LanguageSwitch';

/** Full-screen green drawer for small screens. Esc / close button / link click closes it. */
export default function MobileNav({ id, open, onClose, directionsHref }) {
  const t = useT();
  const ref = useRef(null);
  useFocusTrap(ref, open, onClose);

  if (!open) return null;

  const items = [{ to: ROUTES.home, labelKey: 'nav.home' }, ...NAV_ITEMS];

  return (
    <div
      id={id}
      ref={ref}
      role="dialog"
      tabIndex={-1}
      aria-modal="true"
      aria-label={t('nav.primary')}
      className="on-green fixed inset-0 z-50 flex flex-col bg-dayin-green text-dayin-cream md:hidden"
    >
      <div className="flex h-16 items-center justify-between px-5">
        <Logo variant="on-green" className="h-10" />
        <button
          type="button"
          onClick={onClose}
          aria-label={t('nav.close')}
          className="rounded-full p-2 hover:bg-dayin-cream/10"
          data-autofocus
        >
          <X aria-hidden="true" className="h-7 w-7" strokeWidth={1.5} />
        </button>
      </div>
      <nav aria-label={t('nav.primary')} className="flex flex-1 flex-col justify-center px-8">
        <ul className="space-y-4">
          {items.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end
                onClick={onClose}
                className={({ isActive }) =>
                  `font-heading text-4xl font-bold ${isActive ? 'text-dayin-lantern' : ''}`
                }
              >
                {t(item.labelKey)}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <div className="flex items-center justify-between gap-4 px-8 pb-10">
        <LanguageSwitch />
        {directionsHref && (
          <Button href={directionsHref} icon={MapPin} size="sm">
            {t('nav.directions')}
          </Button>
        )}
      </div>
    </div>
  );
}
