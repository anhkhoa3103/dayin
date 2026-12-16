import { useLang } from '@/i18n/context';
import { LANGS } from '@/i18n/translate';

/** "VI / EN" toggle. Meant for green surfaces (cream text). */
export default function LanguageSwitch({ className = '' }) {
  const { lang, setLang, t } = useLang();
  return (
    <div role="group" aria-label={t('lang.label')} className={`flex items-center ${className}`}>
      {LANGS.map((code, i) => (
        <span key={code} className="flex items-center">
          {i > 0 && (
            <span aria-hidden="true" className="px-1 text-dayin-cream/70">
              /
            </span>
          )}
          <button
            type="button"
            lang={code}
            aria-pressed={lang === code}
            aria-label={t(`lang.${code}Full`)}
            onClick={() => setLang(code)}
            className={`rounded px-2 py-2 text-sm font-semibold transition-colors md:px-1.5 md:py-1 ${
              lang === code
                ? 'text-dayin-cream underline decoration-dayin-lantern decoration-2 underline-offset-4'
                : 'text-dayin-cream/80 hover:text-dayin-cream'
            }`}
          >
            {t(`lang.${code}`)}
          </button>
        </span>
      ))}
    </div>
  );
}
