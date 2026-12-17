import { createContext, useContext, useEffect, useState } from 'react'

// Site language: 'ms' (Bahasa Melayu) or 'en' (English).
const LanguageContext = createContext(null)
const STORAGE_KEY = 'pesona-lang'
const DEFAULT_LANG = 'ms'

function readSavedLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved === 'en' || saved === 'ms' ? saved : DEFAULT_LANG
  } catch {
    return DEFAULT_LANG
  }
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(readSavedLang)

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      // Storage can be unavailable (private mode); the switch still works for this visit.
    }
  }, [lang])

  // t() takes { ms, en } and returns the text for the current language.
  // Plain strings (names, emails) are returned unchanged.
  const t = (value) => (value && typeof value === 'object' ? value[lang] ?? value.ms : value)

  return <LanguageContext.Provider value={{ lang, setLang, t }}>{children}</LanguageContext.Provider>
}

export function useLang() {
  return useContext(LanguageContext)
}
