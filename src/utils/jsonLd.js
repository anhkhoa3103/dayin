import pick from './pick';
import { IMAGES } from './assets';

const DAY_NAMES = {
  'Mo-Su': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
};

/** schema.org CafeOrCoffeeShop for Home and Visit. */
export function cafeJsonLd(site, origin, lang) {
  const { hours } = site;
  return {
    '@context': 'https://schema.org',
    '@type': 'CafeOrCoffeeShop',
    name: site.name,
    description: pick(site.bio, lang),
    url: origin,
    image: `${origin}${IMAGES.hero}`,
    telephone: site.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address,
      addressLocality: 'Hồ Chí Minh',
      addressCountry: 'VN',
    },
    geo: { '@type': 'GeoCoordinates', latitude: site.lat, longitude: site.lng },
    openingHours: `${hours.days} ${hours.open}-${hours.close}`,
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: DAY_NAMES[hours.days] ?? DAY_NAMES['Mo-Su'],
      opens: hours.open,
      closes: hours.close,
    },
    servesCuisine: site.servesCuisine,
    sameAs: Object.values(site.social),
  };
}
