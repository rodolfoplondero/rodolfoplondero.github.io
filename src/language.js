import { createContext, useContext } from 'react'

export const LANGUAGES = [
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'pt-BR', label: 'PT', name: 'Português (Brasil)' },
]

export const DEFAULT_LANGUAGE = 'en'

export const LanguageContext = createContext(null)

export function useLanguage() {
  return useContext(LanguageContext)
}
