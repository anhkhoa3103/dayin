import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { MapPin, Menu as MenuIcon } from 'lucide-react';
import { useT } from '@/i18n/context';
import { NAV_ITEMS, ROUTES } from '@/constants/routes';
import { getSite } from '@/services/siteService';
import useService from '@/hooks/useService';
import useScrolled from '@/hooks/useScrolled';
import { directionsUrl } from '@/utils/mapsUrl';
import Logo from '@/components/brand/Logo';
import Button from '@/components/ui/Button';
import Container from '@/components/ui/Container';
import LanguageSwitch from './LanguageSwitch';
import MobileNav from './MobileNav';

const DRAWER_ID = 'mobile-nav';

/** Transparent over the Home hero, solid green once scrolled (and always on other pages). */
export default function Header({ overHero = false }) {
  const t = useT();
  const site = useService(getSite);
  const scrolled = useScrolled(24);
  const [open, setOpen] = useState(false);
  const solid = !overHero || scrolled;
  const directions = site ? directionsUrl(site.lat, site.lng) : null;

  return (
    <header
      className={`on-green fixed inset-x-0 top-0 z-40 text-dayin-cream transition-colors duration-300 ${
        solid ? 'bg-dayin-green shadow-md shadow-dayin-ink/10' : 'bg-transparent'
      }`}
    >
      <Container className="flex h-16 items-center justify-between gap-4 md:h-20">
        <Link to={ROUTES.home} className="shrink-0 rounded">
          <Logo variant="on-green" className="h-10 md:h-12" />
        </Link>

        <nav aria-label={t('nav.primary')} className="hidden md:block">
          <ul className="flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    `font-medium underline-offset-8 hover:underline ${
                      isActive ? 'underline decoration-dayin-lantern decoration-2' : ''
                    }`
                  }
                >
                  {t(item.labelKey)}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 md:gap-5">
          {/* Always visible: switching language should not need the drawer. */}
          <LanguageSwitch />
          {directions && (
            <Button href={directions} icon={MapPin} size="sm" className="hidden sm:inline-flex">
              {t('nav.directions')}
            </Button>
          )}
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label={t('nav.open')}
            aria-expanded={open}
            aria-controls={DRAWER_ID}
            className="rounded-full p-2 hover:bg-dayin-cream/10 md:hidden"
          >
            <MenuIcon aria-hidden="true" className="h-7 w-7" strokeWidth={1.5} />
          </button>
        </div>
      </Container>

      <MobileNav
        id={DRAWER_ID}
        open={open}
        onClose={() => setOpen(false)}
        directionsHref={directions}
      />
    </header>
  );
}
