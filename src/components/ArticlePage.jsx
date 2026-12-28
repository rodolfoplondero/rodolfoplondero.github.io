import { useLanguage } from '../language'
import { formatDate } from '../formatDate'
import ArticleComments from './ArticleComments'
import ArticleRating from './ArticleRating'
import ArticleShell from './ArticleShell'

export default function ArticlePage({ article, alternates }) {
  const { language, t } = useLanguage()
  const labels = t.articlesUi

  return (
    <ArticleShell alternates={alternates}>
      <article>
        <header className="article-header">
          <h1>{article.title}</h1>
          <p className="article-header__description">{article.description}</p>
          <p className="article-list__meta">
            <time dateTime={article.date}>{formatDate(article.date, language)}</time>
            {' · '}
            {labels.minutes(article.minutes)}
            {article.updated && (
              <>
                {' · '}
                {labels.updated}{' '}
                <time dateTime={article.updated}>{formatDate(article.updated, language)}</time>
              </>
            )}
            {article.isDraft && ` · ${labels.draft}`}
            {/* Filled by article-engagement.js. The read count is an event,
                whose name in GoatCounter cannot start with "/", and it shows only
                in a browser that opened the site with ?reads=on. */}
            <span
              hidden
              data-count-path={article.path}
              data-one={labels.views.one}
              data-other={labels.views.other}
            />
            <span
              hidden
              data-read-event
              data-count-path={`read${article.path}`}
              data-one={labels.reads.one}
              data-other={labels.reads.other}
            />
          </p>
          {article.tags.length > 0 && (
            <ul className="project-card__tags">
              {article.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          )}
        </header>
        {/* Written by the site's owner in articles/, never by a visitor. */}
        <div className="prose" dangerouslySetInnerHTML={{ __html: article.html }} />
      </article>
      <ArticleRating path={article.path} />
      <ArticleComments folder={article.folder} />
    </ArticleShell>
  )
}
