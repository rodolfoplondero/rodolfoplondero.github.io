// Inlined into the article pages, which have no other script. Plays a figure
// each time it comes into view; the animations themselves are in index.css.
// `motion` is set in index.html, and only when the visitor accepts motion.
;(function () {
  if (!document.documentElement.classList.contains('motion')) return
  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.intersectionRatio >= 0.35) entry.target.classList.add('is-playing')
        // Reset only once it is out of sight, so nothing vanishes on screen.
        else if (!entry.isIntersecting) entry.target.classList.remove('is-playing')
      })
    },
    { threshold: [0, 0.35] },
  )
  document.querySelectorAll('.prose figure').forEach(function (figure) {
    observer.observe(figure)
  })
})()
