/** Placeholder icon for a menu item without a photo. */
export const fallbackIconFor = (item) =>
  item?.category === 'bakes-brunch' ? 'Croissant' : 'CupSoda';

export const byCategory = (items, categoryId) => items.filter((i) => i.category === categoryId);

export const findItem = (items, id) => items.find((i) => i.id === id) ?? null;
