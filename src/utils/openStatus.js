const TIME_ZONE = 'Asia/Ho_Chi_Minh';

const toMinutes = (hhmm) => {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
};

/** Minutes since midnight in Ho Chi Minh City for the given instant. */
export function minutesInSaigon(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: TIME_ZONE,
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(now);
  const get = (type) => Number(parts.find((p) => p.type === type)?.value ?? 0);
  return get('hour') * 60 + get('minute');
}

/**
 * Daily opening status. `hours` = { open: "07:00", close: "22:00" }.
 * Supports closing after midnight (close <= open).
 * Returns { isOpen, until } — `until` is the closing time when open, else the next opening time.
 */
export function getOpenStatus(hours, now = new Date()) {
  if (!hours?.open || !hours?.close) return { isOpen: false, until: null };
  const cur = minutesInSaigon(now);
  const open = toMinutes(hours.open);
  const close = toMinutes(hours.close);
  const isOpen = close > open ? cur >= open && cur < close : cur >= open || cur < close;
  return { isOpen, until: isOpen ? hours.close : hours.open };
}
