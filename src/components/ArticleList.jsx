import { useLanguage } from '../language'
import { formatDate } from '../formatDate'

export default function ArticleList({ articles, headingLevel: Heading = 'h3' }) {
  const { language, t } = useLanguage()

  return (
    <ul className="article-list">
      {articles.map((article) => (
        <li key={article.path}>
          <p className="article-list__meta">
            <time dateTime={article.date}>{formatDate(article.date, language)}</time>
            {' · '}
            {t.articlesUi.minutes(article.minutes)}
            {article.isDraft && ` · ${t.articlesUi.draft}`}
          </p>
          <Heading>
            <a href={article.path}>{article.title}</a>
          </Heading>
          <p>{article.description}</p>
        </li>
      ))}
    </ul>
  )
}
