import site from '@/data/site.json';
import gallery from '@/data/gallery.json';

// Static JSON today; swap the bodies for fetch() calls when an API exists.
export const getSite = () => Promise.resolve(site);

export const getGallery = () => Promise.resolve(gallery);
