import { useLanguage } from '../language'
import ArticleList from './ArticleList'
import ArticleShell from './ArticleShell'

export default function ArticlesIndex({ articles, alternates }) {
  const { t } = useLanguage()

  return (
    <ArticleShell alternates={alternates}>
      <header className="article-header">
        <h1>{t.articlesUi.title}</h1>
        <p className="article-header__description">{t.articlesUi.description}</p>
      </header>
      <ArticleList articles={articles} headingLevel="h2" />
    </ArticleShell>
  )
}
