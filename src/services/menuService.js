import menu from '@/data/menu.json';

// Static JSON today; swap the bodies for fetch() calls when an API exists.

/** { categories, items } */
export const getMenu = () => Promise.resolve(menu);

export const getMenuItem = (id) => Promise.resolve(menu.items.find((i) => i.id === id) ?? null);
