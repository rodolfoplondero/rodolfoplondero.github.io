import { createContext, useContext } from 'react'
import articles from 'virtual:articles'
import en from './content/en'
import ptBR from './content/pt-BR'

// Until a language has a published article, its home page shows neither the
// section nor the link to it.
function withArticles(code, content) {
  const own = articles.filter((article) => article.language === code)
  return {
    ...content,
    articles: own,
    sections: content.sections.filter(({ id }) => id !== 'artigos' || own.length > 0),
  }
}

export const LANGUAGES = [
  { code: 'en', label: 'EN', name: 'English', path: '/', content: withArticles('en', en) },
  {
    code: 'pt-BR',
    label: 'PT',
    name: 'Português (Brasil)',
    path: '/pt-br/',
    content: withArticles('pt-BR', ptBR),
  },
]

export const LANGUAGE_STORAGE_KEY = 'language'

export const findLanguage = (code) => LANGUAGES.find((language) => language.code === code)

// Each language has its own URL and its own prerendered HTML file, so the path
// alone decides. The redirects for ?lang= links and for returning visitors
// happen earlier, in the inline script in index.html.
export function languageFromPath(pathname) {
  return pathname.startsWith('/pt-br') ? 'pt-BR' : 'en'
}

export const LanguageContext = createContext(null)

export function useLanguage() {
  return useContext(LanguageContext)
}
