// Inlined into the article pages, after article-motion.js. Shows the view
// count, and the read count to the site's owner, reports a read, and runs the star rating. All of it goes through
// GoatCounter, and nothing happens while its code is not set in src/data.js.
;(function () {
  var READ_SECONDS = 30
  var counter = document.querySelector('script[data-goatcounter]')
  if (!counter) return

  function whenVisible(element, run) {
    if (!('IntersectionObserver' in window)) return run()
    var observer = new IntersectionObserver(function (entries) {
      if (
        !entries.some(function (entry) {
          return entry.isIntersecting
        })
      )
        return
      observer.disconnect()
      run()
    })
    observer.observe(element)
  }

  // Resolves to the formatted count, or null when it could not be read.
  // GoatCounter answers 404 while a path has no visit.
  function fetchCount(path) {
    var url = counter.dataset.goatcounter + 'er/' + encodeURIComponent(path) + '.json'
    return fetch(url)
      .then(function (response) {
        if (response.status === 404) return { count: '0' }
        return response.ok ? response.json() : null
      })
      .then(function (data) {
        return data ? data.count : null
      })
      .catch(function () {
        return null
      })
  }

  // The no-break space keeps the number and its word on one line.
  function label(element, count) {
    var text = count === '1' ? element.dataset.one : element.dataset.other
    return text.replace('{count} ', count + '\u00a0')
  }

  // False when an ad blocker stopped the script or GoatCounter would ignore
  // the event, as it does on localhost.
  function sendEvent(path) {
    var goatcounter = window.goatcounter
    if (!goatcounter || !goatcounter.count || goatcounter.filter()) return false
    goatcounter.count({ path: path, title: document.title, event: true })
    return true
  }

  // Reads are for the site's owner: ?reads=on shows them in this browser from
  // then on, and ?reads=off hides them again. Not a secret, only out of sight:
  // GoatCounter gives any count to whoever asks for it.
  function ownerSeesReads() {
    var asked = new URLSearchParams(location.search).get('reads')
    try {
      if (asked === 'on') localStorage.setItem('reads', 'on')
      if (asked === 'off') localStorage.removeItem('reads')
      return localStorage.getItem('reads') === 'on'
    } catch {
      return asked === 'on'
    }
  }

  var showReads = ownerSeesReads()
  document.querySelectorAll('[data-count-path]').forEach(function (element) {
    var isRead = 'readEvent' in element.dataset
    if (isRead && !showReads) return
    fetchCount(element.dataset.countPath).then(function (count) {
      if (!count || (count === '0' && !isRead)) return
      element.textContent = ' · ' + label(element, count)
      element.hidden = false
    })
  })

  // A read: the end of the text was on screen and the page was visible for
  // READ_SECONDS. GoatCounter ignores repeats from the same visit.
  function trackRead(path) {
    var seconds = 0
    var reachedEnd = false
    whenVisible(document.querySelector('.prose').lastElementChild, function () {
      reachedEnd = true
    })
    var timer = setInterval(function () {
      if (document.visibilityState === 'visible') seconds++
      if (!reachedEnd || seconds < READ_SECONDS) return
      clearInterval(timer)
      sendEvent(path)
    }, 1000)
  }

  var reads = document.querySelector('[data-read-event]')
  if (reads) trackRead(reads.dataset.countPath)

  // The vote is remembered in the browser, so each one votes once per article.
  function startRating(rating) {
    var path = rating.dataset.path
    var key = 'rating:' + path
    var buttons = Array.from(rating.querySelectorAll('button'))
    var average = rating.querySelector('.article-rating__average')
    var status = rating.querySelector('.article-rating__status')
    var votes = null
    var vote = 0
    try {
      vote = Number(localStorage.getItem(key)) || 0
    } catch {
      // Storage can be blocked; the vote is just not remembered.
    }

    function showVote() {
      rating.classList.toggle('is-rated', vote > 0)
      buttons.forEach(function (button, index) {
        button.classList.toggle('is-on', index < vote)
        button.setAttribute('aria-pressed', String(index + 1 === vote))
        button.setAttribute('aria-disabled', String(vote > 0))
      })
      if (vote) status.textContent = rating.dataset.thanks.replace('{stars}', vote)
    }

    function showAverage() {
      if (!votes) return
      var total = 0
      var sum = 0
      votes.forEach(function (count, index) {
        total += count
        sum += count * (index + 1)
      })
      if (!total) return
      var mean = (sum / total).toLocaleString(document.documentElement.lang, {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1,
      })
      average.textContent = label(rating, String(total)).replace('{average}', mean)
    }

    buttons.forEach(function (button, index) {
      button.addEventListener('click', function () {
        if (vote) return
        if (!sendEvent('rating-' + (index + 1) + path)) {
          status.textContent = rating.dataset.failed
          return
        }
        vote = index + 1
        try {
          localStorage.setItem(key, vote)
        } catch {
          // Not remembered.
        }
        // GoatCounter takes hours to show it, so it is added here.
        if (votes) votes[index]++
        showVote()
        showAverage()
      })
    })

    showVote()
    rating.hidden = false
    whenVisible(rating, function () {
      var mine = vote
      Promise.all(
        buttons.map(function (_, index) {
          return fetchCount('rating-' + (index + 1) + path)
        }),
      ).then(function (counts) {
        votes = counts.map(function (count) {
          return count ? Number(count.replace(/\D/g, '')) : 0
        })
        // Voted while the counts were on their way.
        if (vote && vote !== mine) votes[vote - 1]++
        showAverage()
      })
    })
  }

  var rating = document.querySelector('.article-rating')
  if (rating) startRating(rating)
})()
