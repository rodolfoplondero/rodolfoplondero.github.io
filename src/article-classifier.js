// Inlined into the article pages. Runs the "business or system exception?"
// questions; the form comes from components/ExceptionClassifier.jsx.
;(function () {
  var classifier = document.querySelector('.exception-classifier')
  if (!classifier) return

  var outcomes = JSON.parse(classifier.dataset.outcomes)
  var inputs = Array.from(classifier.querySelectorAll('input'))

  function show(selector, text) {
    classifier.querySelector(selector).textContent = text
  }

  function decide(answers) {
    // When every item stops, the cause is not in the item, whatever a retry does.
    if (answers.others === 'no') return 'everyItem'
    if (answers.retry === 'unsure') return 'unsure'
    return answers.retry === 'yes' ? 'system' : 'business'
  }

  function update() {
    var answers = {}
    inputs.forEach(function (input) {
      if (input.checked) answers[input.name] = input.value
    })
    var outcome = outcomes[decide(answers)]
    show('[data-verdict]', outcome.title)
    show('[data-advice]', outcome.text + (answers.saved === 'yes' ? ' ' + outcome.saved : ''))
    show('[data-result="again"]', outcome.again)
    show('[data-result="owner"]', outcome.owner)
  }

  classifier.addEventListener('change', update)
  update()
  classifier.hidden = false
})()
