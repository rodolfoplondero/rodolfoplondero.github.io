/* eslint-disable react-refresh/only-export-components -- build-time entry, never hot reloaded */
import { renderToStaticMarkup, renderToString } from 'react-dom/server'
import App from './App.jsx'
import ArticlePage from './components/ArticlePage.jsx'
import ArticlesIndex from './components/ArticlesIndex.jsx'
import LanguageProvider from './components/LanguageProvider.jsx'
import RpaCalculator from './components/RpaCalculator.jsx'
import { LANGUAGES } from './language'
import { renderArticleHead, renderArticlesIndexHead } from './seo'

export { LANGUAGES }
export { SITE_URL, renderHomeHead } from './seo'

const withLanguage = (code, page) => (
  <LanguageProvider initialLanguage={code}>{page}</LanguageProvider>
)

// A comment, so the Markdown preview on GitHub does not show it.
const withCalculator = (article) => ({
  ...article,
  html: article.html.replace('<!-- rpa-calculator -->', () =>
    renderToStaticMarkup(withLanguage(article.language, <RpaCalculator />)),
  ),
})

export function render(code) {
  return renderToString(withLanguage(code, <App />))
}

// One page per article, and one list per language that has any.
export function renderArticlePages(articles) {
  const lists = LANGUAGES.map(({ code, path }) => ({
    code,
    path: `${path}articles/`,
    articles: articles.filter((article) => article.language === code),
  })).filter((list) => list.articles.length > 0)

  return [
    ...lists.map(({ code, path, articles: own }) => ({
      code,
      path,
      alternates: lists,
      lastModified: own
        .map(({ date, updated }) => updated ?? date)
        .sort()
        .at(-1),
      head: renderArticlesIndexHead(code, path, lists),
      body: renderToStaticMarkup(
        withLanguage(code, <ArticlesIndex articles={own} alternates={lists} />),
      ),
    })),
    ...articles.map((article) => {
      const alternates = LANGUAGES.flatMap(({ code }) =>
        articles
          .filter((other) => other.folder === article.folder && other.language === code)
          .map(({ path }) => ({ code, path })),
      )
      return {
        code: article.language,
        path: article.path,
        alternates,
        lastModified: article.updated ?? article.date,
        head: renderArticleHead(article, alternates),
        body: renderToStaticMarkup(
          withLanguage(
            article.language,
            <ArticlePage article={withCalculator(article)} alternates={alternates} />,
          ),
        ),
      }
    }),
  ]
}
