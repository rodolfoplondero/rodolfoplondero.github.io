import { useLanguage } from '../language'
import ArticleList from './ArticleList'
import Reveal from './Reveal'

const SHOWN = 3

export default function Articles() {
  const { language, t, sectionLabel } = useLanguage()
  if (t.articles.length === 0) return null

  return (
    <section id="artigos" className="section">
      <Reveal as="p" className="queue-tag">
        QUEUE: {sectionLabel('artigos').toUpperCase()}
      </Reveal>
      <Reveal as="h2" className="section__title">
        {sectionLabel('artigos')}
      </Reveal>
      <Reveal>
        <ArticleList articles={t.articles.slice(0, SHOWN)} />
        <p className="article-list__all">
          <a href={language === 'en' ? '/articles/' : '/pt-br/articles/'}>{t.articlesUi.all}</a>
        </p>
      </Reveal>
    </section>
  )
}
