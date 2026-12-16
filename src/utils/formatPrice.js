/** 65000 -> "65.000đ" (vi) / "65,000₫" (en) */
export default function formatPrice(value, lang) {
  if (typeof value !== 'number') return '';
  return lang === 'en'
    ? `${new Intl.NumberFormat('en-US').format(value)}₫`
    : `${new Intl.NumberFormat('vi-VN').format(value)}đ`;
}
