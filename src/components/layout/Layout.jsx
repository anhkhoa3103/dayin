import { Suspense, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { useT } from '@/i18n/context';
import { ROUTES } from '@/constants/routes';
import Header from './Header';
import Footer from './Footer';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function Layout() {
  const t = useT();
  const { pathname } = useLocation();
  const isHome = pathname === ROUTES.home;

  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded bg-dayin-cognac px-4 py-2 text-dayin-tile focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        {t('a11y.skip')}
      </a>
      <ScrollToTop />
      <Header overHero={isHome} />
      <main id="main" tabIndex={-1} className={`outline-none ${isHome ? '' : 'pt-16 md:pt-20'}`}>
        <Suspense fallback={<div className="min-h-screen" />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
