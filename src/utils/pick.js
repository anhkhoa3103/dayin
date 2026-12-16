/**
 * Pick the active language from a `{ vi, en }` field. Plain strings pass through.
 * Falls back to Vietnamese, then to the first available value.
 */
export default function pick(field, lang) {
  if (field == null) return '';
  if (typeof field !== 'object') return field;
  return field[lang] ?? field.vi ?? Object.values(field)[0] ?? '';
}
