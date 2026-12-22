import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  LANGUAGE_STORAGE_KEY,
  LanguageContext,
  findLanguage,
  languageFromPath,
} from '../language'

export default function LanguageProvider({ initialLanguage, children }) {
  const [language, setLanguageState] = useState(initialLanguage)
  const t = findLanguage(language).content

  useEffect(() => {
    document.documentElement.lang = language
    document.title = t.meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description)
  }, [language, t])

  // Section links push history entries, so Back can cross a language switch.
  useEffect(() => {
    const onPopState = () => setLanguageState(languageFromPath(window.location.pathname))
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const setLanguage = useCallback((next) => {
    setLanguageState(next)
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, next)
    } catch {
      // Not remembered, but the switch still works for this visit.
    }
    window.history.replaceState(null, '', findLanguage(next).path + window.location.hash)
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
