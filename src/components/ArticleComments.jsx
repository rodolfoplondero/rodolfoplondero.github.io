import { comments } from '../data'
import { useLanguage } from '../language'

// giscus fills the box; article-engagement.js passes these attributes on to it.
// "pathname" gives each language of an article its own discussion.
export default function ArticleComments() {
  const { language, t } = useLanguage()
  const labels = t.articlesUi.comments
  if (!comments.categoryId) return null

  return (
    <section className="article-comments" aria-labelledby="comments-title">
      <h2 id="comments-title">{labels.title}</h2>
      <p>
        {labels.note} <a href={`https://github.com/${comments.repo}/discussions`}>{labels.link}</a>
      </p>
      <div
        id="comments"
        className="giscus"
        data-repo={comments.repo}
        data-repo-id={comments.repoId}
        data-category={comments.category}
        data-category-id={comments.categoryId}
        data-mapping="pathname"
        data-strict="1"
        data-reactions-enabled="1"
        data-input-position="top"
        data-lang={language === 'pt-BR' ? 'pt' : language}
      />
    </section>
  )
}
