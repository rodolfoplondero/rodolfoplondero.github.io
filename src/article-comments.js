// Inlined into the article pages. Loads the comments, which are GitHub
// Discussions shown by giscus, in the theme of the page.
;(function () {
  var section = document.querySelector('.article-comments')
  if (!section) return

  // Back from the GitHub sign-in, the address carries the visitor's giscus
  // session. giscus would store it by itself, but only after GoatCounter had
  // sent the query string along with the visit. This runs before both.
  var url = new URL(location.href)
  var session = url.searchParams.get('giscus')
  if (session) {
    try {
      localStorage.setItem('giscus-session', JSON.stringify(session))
    } catch {
      // Storage can be blocked; the visitor stays signed out.
    }
    url.searchParams.delete('giscus')
    history.replaceState(null, '', url)
  }

  var dark = matchMedia('(prefers-color-scheme: dark)')
  function theme() {
    var name = document.documentElement.dataset.theme || (dark.matches ? 'dark' : 'light')
    return section.dataset.themes + name + '.css'
  }

  var script = document.createElement('script')
  script.src = 'https://giscus.app/client.js'
  script.async = true
  script.crossOrigin = 'anonymous'
  Object.assign(script.dataset, {
    repo: section.dataset.repo,
    repoId: section.dataset.repoId,
    category: section.dataset.category,
    categoryId: section.dataset.categoryId,
    mapping: 'specific',
    term: section.dataset.term,
    strict: '1',
    reactionsEnabled: '0',
    inputPosition: 'top',
    lang: section.dataset.lang,
    theme: theme(),
    loading: 'lazy',
  })
  section.hidden = false
  section.appendChild(script)

  dark.addEventListener('change', function () {
    var frame = section.querySelector('iframe')
    if (!frame) return
    frame.contentWindow.postMessage(
      { giscus: { setConfig: { theme: theme() } } },
      'https://giscus.app',
    )
  })
})()
