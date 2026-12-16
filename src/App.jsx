import { lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import LanguageProvider from '@/i18n/LanguageContext';
import Layout from '@/components/layout/Layout';
import { ROUTES } from '@/constants/routes';

const Home = lazy(() => import('./pages/Home'));
const Menu = lazy(() => import('./pages/Menu'));
const Space = lazy(() => import('./pages/Space'));
const Visit = lazy(() => import('./pages/Visit'));
const NotFound = lazy(() => import('./pages/NotFound'));
const Styleguide = lazy(() => import('./pages/Styleguide'));

export default function App() {
  return (
    <HelmetProvider>
      <LanguageProvider>
        <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <Routes>
            <Route element={<Layout />}>
              <Route path={ROUTES.home} element={<Home />} />
              <Route path={ROUTES.menu} element={<Menu />} />
              <Route path={ROUTES.space} element={<Space />} />
              <Route path={ROUTES.visit} element={<Visit />} />
              <Route path={ROUTES.styleguide} element={<Styleguide />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </LanguageProvider>
    </HelmetProvider>
  );
}
