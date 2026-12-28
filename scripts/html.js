import { readFile } from 'node:fs/promises'

// Article pages are plain HTML: they keep the styles and swap the app for the
// few lines that play the figures, count the visits and ratings, load the
// comments, and run the calculator and the exception classifier.
export async function toArticleTemplate(template, stylesheet = '') {
  const files = [
    'src/article-motion.js',
    'src/article-engagement.js',
    'src/article-comments.js',
    'src/article-calculator.js',
    'src/article-classifier.js',
  ]
  const scripts = await Promise.all(files.map((file) => readFile(file, 'utf8')))
  return fill(template, /<script type="module"[^>]*><\/script>/, stylesheet).replace(
    '</body>',
    () => `  <script>\n${scripts.join('')}    </script>\n  </body>`,
  )
}

// Function replacers, so a "$" in the content is never read as a pattern.
export function fill(html, pattern, value) {
  if (!pattern.test(html)) throw new Error(`index.html has nothing that matches ${pattern}`)
  return html.replace(pattern, () => value)
}

export function fillPage(template, { code, head, body }) {
  let html = fill(template, /<html lang="[^"]*">/, `<html lang="${code}">`)
  html = fill(html, /<!--seo:start-->[\s\S]*<!--seo:end-->/, head)
  return fill(html, /<div id="root"><\/div>/, `<div id="root">${body}</div>`)
}
