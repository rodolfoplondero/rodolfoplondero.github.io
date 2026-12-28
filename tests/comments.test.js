import { afterEach, expect, it } from 'vitest'
import { loadArticles } from '../scripts/articles.js'
import { comments } from '../src/data.js'
import { renderArticlePages } from '../src/entry-server.jsx'

const { categoryId } = comments

afterEach(() => {
  comments.categoryId = categoryId
})

async function articleBodies() {
  const articles = await loadArticles()
  const pages = renderArticlePages(articles)
  return articles.map((article) => ({
    article,
    body: pages.find(({ path }) => path === article.path).body,
  }))
}

it('leaves the comments out while giscus is not set up', async () => {
  comments.categoryId = ''
  for (const { body } of await articleBodies()) expect(body).not.toContain('article-comments')
})

it('gives both languages of an article the same discussion', async () => {
  comments.categoryId = 'demo'
  for (const { article, body } of await articleBodies()) {
    expect(body).toContain(`data-term="articles/${article.folder}"`)
    expect(body).toContain(`data-lang="${article.language === 'en' ? 'en' : 'pt'}"`)
  }
})
