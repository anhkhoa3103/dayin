export const directionsUrl = (lat, lng) =>
  `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;

export const embedMapUrl = (lat, lng) =>
  `https://www.google.com/maps?q=${lat},${lng}&z=17&output=embed`;

/** "0904 108 896" -> "tel:+84904108896" */
export const telUrl = (phone) => {
  const digits = String(phone).replace(/\D/g, '');
  return `tel:${digits.startsWith('0') ? `+84${digits.slice(1)}` : `+${digits}`}`;
};

export const zaloUrl = (number) => `https://zalo.me/${String(number).replace(/\D/g, '')}`;
