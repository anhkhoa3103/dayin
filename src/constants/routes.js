export const ROUTES = {
  home: '/',
  menu: '/menu',
  space: '/khong-gian',
  visit: '/ghe-quan',
  styleguide: '/styleguide',
};

/** Primary navigation, labels are i18n keys. */
export const NAV_ITEMS = [
  { to: ROUTES.menu, labelKey: 'nav.menu' },
  { to: ROUTES.space, labelKey: 'nav.space' },
  { to: ROUTES.visit, labelKey: 'nav.visit' },
];

export const menuMoodUrl = (moodId) => `${ROUTES.menu}?mood=${encodeURIComponent(moodId)}`;
