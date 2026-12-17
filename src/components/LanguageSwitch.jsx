import { useLang } from '../i18n/LanguageContext.jsx'

const options = [
  { code: 'ms', label: 'BM', name: 'Bahasa Melayu' },
  { code: 'en', label: 'EN', name: 'English' },
]

export default function LanguageSwitch() {
  const { lang, setLang, t } = useLang()

  return (
    <div className="lang-switch" role="group" aria-label={t({ ms: 'Pilih bahasa', en: 'Choose language' })}>
      {options.map((option) => (
        <button
          key={option.code}
          type="button"
          lang={option.code}
          aria-pressed={lang === option.code}
          title={option.name}
          onClick={() => setLang(option.code)}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}
