import vi from './vi';
import en from './en';

export const DICTIONARIES = { vi, en };
export const LANGS = ['vi', 'en'];
export const DEFAULT_LANG = 'vi';

const lookup = (dict, key) =>
  key.split('.').reduce((node, part) => (node == null ? undefined : node[part]), dict);

/**
 * `translate('en', 'status.open', { time: '22:00' })`.
 * Falls back to Vietnamese, then to the key itself (so missing strings are visible).
 */
export function translate(lang, key, vars) {
  let value = lookup(DICTIONARIES[lang], key);
  if (typeof value !== 'string') value = lookup(DICTIONARIES[DEFAULT_LANG], key);
  if (typeof value !== 'string') return key;
  if (!vars) return value;
  return value.replace(/\{(\w+)\}/g, (m, name) => (name in vars ? String(vars[name]) : m));
}
