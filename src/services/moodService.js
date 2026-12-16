import moods from '@/data/moods.json';

// Static JSON today; swap the body for a fetch() call when an API exists.
export const getMoods = () => Promise.resolve(moods);
