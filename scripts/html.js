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
