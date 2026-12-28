import { comments } from '../data'
import { useLanguage } from '../language'
import { SITE_URL } from '../seo'

// Hidden until article-comments.js, which loads giscus, is running. Both
// languages of an article share one discussion, named after its folder.
export default function ArticleComments({ folder }) {
  const { language, t } = useLanguage()
  const labels = t.articlesUi.comments
  if (!comments.categoryId) return null

  return (
    <section
      className="article-comments"
      aria-labelledby="comments-title"
      hidden
      data-repo={comments.repo}
      data-repo-id={comments.repoId}
      data-category={comments.category}
      data-category-id={comments.categoryId}
      data-term={`articles/${folder}`}
      data-lang={language.slice(0, 2)}
      data-themes={`${SITE_URL}/giscus-`}
    >
      <h2 id="comments-title">{labels.title}</h2>
      <p>{labels.note}</p>
      <div className="giscus" />
    </section>
  )
}
