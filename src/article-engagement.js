// Inlined into the article pages, after article-motion.js. Shows the view and
// read counts, reports a read, and loads the comments when they come near.
// Each part does nothing while its service is not set up in src/data.js.
;(function () {
  var READ_SECONDS = 30
  // Back from the GitHub login, the address holds the visitor's giscus session.
  // It must not reach GoatCounter, which records the query string.
  var isLoginReturn = new URLSearchParams(location.search).has('giscus')

  function whenVisible(element, margin, run) {
    if (!('IntersectionObserver' in window)) return run()
    var observer = new IntersectionObserver(
      function (entries) {
        if (
          !entries.some(function (entry) {
            return entry.isIntersecting
          })
        )
          return
        observer.disconnect()
        run()
      },
      { rootMargin: margin },
    )
    observer.observe(element)
  }

  function showCount(element, endpoint) {
    // GoatCounter answers 404 until the first visit; the count stays hidden.
    fetch(endpoint + 'er/' + encodeURIComponent(element.dataset.countPath) + '.json')
      .then(function (response) {
        return response.ok ? response.json() : null
      })
      .then(function (data) {
        if (!data || !data.count) return
        var label = data.count === '1' ? element.dataset.one : element.dataset.other
        // The no-break space keeps the number and its word on one line.
        element.textContent = ' · ' + label.replace('{count} ', data.count + '\u00a0')
        element.hidden = false
      })
      .catch(function () {})
  }

  // A read: the end of the text was on screen and the page was visible for
  // READ_SECONDS. GoatCounter ignores repeats from the same visit.
  function trackRead(path) {
    var seconds = 0
    var reachedEnd = false
    whenVisible(document.querySelector('.prose').lastElementChild, '0px', function () {
      reachedEnd = true
    })
    var timer = setInterval(function () {
      if (document.visibilityState === 'visible') seconds++
      if (!reachedEnd || seconds < READ_SECONDS) return
      clearInterval(timer)
      // Absent when an ad blocker stopped the script.
      if (window.goatcounter && window.goatcounter.count)
        window.goatcounter.count({ path: path, title: document.title, event: true })
    }, 1000)
  }

  var counter = document.querySelector('script[data-goatcounter]')
  var reads = document.querySelector('[data-read-event]')
  if (counter) {
    document.querySelectorAll('[data-count-path]').forEach(function (element) {
      showCount(element, counter.dataset.goatcounter)
    })
    if (isLoginReturn) window.goatcounter = { no_onload: true }
    else if (reads) trackRead(reads.dataset.countPath)
  }

  function loadComments() {
    var script = document.createElement('script')
    Object.assign(script.dataset, comments.dataset)
    var theme = document.documentElement.dataset.theme
    if (!theme) theme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
    script.dataset.theme = location.origin + '/giscus-' + theme + '.css'
    script.src = 'https://giscus.app/client.js'
    script.crossOrigin = 'anonymous'
    script.async = true
    document.body.appendChild(script)
  }

  var comments = document.querySelector('.giscus')
  if (comments) {
    if (isLoginReturn) loadComments()
    else whenVisible(comments, '600px', loadComments)
  }
})()
