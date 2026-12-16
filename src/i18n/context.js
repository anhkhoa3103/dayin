import { createContext, useContext } from 'react';
import { DEFAULT_LANG, translate } from './translate';

export const LanguageContext = createContext({
  lang: DEFAULT_LANG,
  setLang: () => {},
  t: (key, vars) => translate(DEFAULT_LANG, key, vars),
});

/** { lang, setLang, t } */
export const useLang = () => useContext(LanguageContext);

/** Returns `t(key, vars)` for the active language. */
export const useT = () => useContext(LanguageContext).t;
