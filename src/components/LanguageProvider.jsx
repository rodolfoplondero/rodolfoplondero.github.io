import { useCallback, useEffect, useMemo, useState } from 'react'
import en from '../content/en'
import ptBR from '../content/pt-BR'
import { DEFAULT_LANGUAGE, LanguageContext } from '../language'

const CONTENT = { en, 'pt-BR': ptBR }
const STORAGE_KEY = 'language'

const isSupported = (code) => Object.hasOwn(CONTENT, code)

// ?lang= wins so a link can point at one language, then the visitor's last
// choice. The browser language is deliberately ignored: English is the default.
function getInitialLanguage() {
  const requested = new URLSearchParams(window.location.search).get('lang')
  if (requested && isSupported(requested)) return requested
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored && isSupported(stored)) return stored
  } catch {
    // Storage can be blocked; the default still applies.
  }
  return DEFAULT_LANGUAGE
}

export default function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(getInitialLanguage)
  const t = CONTENT[language]

  useEffect(() => {
    document.documentElement.lang = language
    document.title = t.meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description)
  }, [language, t])

  const setLanguage = useCallback((next) => {
    setLanguageState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Not remembered, but the switch still works for this visit.
    }
    // Keep the address in step, so a reload or a copied link matches the page.
    const url = new URL(window.location.href)
    if (next === DEFAULT_LANGUAGE) url.searchParams.delete('lang')
    else url.searchParams.set('lang', next)
    window.history.replaceState(null, '', url)
  }, [])

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      t,
      sectionLabel: (id) => t.sections.find((section) => section.id === id).label,
    }),
    [language, setLanguage, t],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
