// Inlined into the article pages. Runs the "is it worth automating?" calculator
// of the RPA article; the form comes from components/RpaCalculator.jsx.
;(function () {
  // The article states both cutoffs, so change them there too.
  var PAYBACK_MONTHS = 12
  var EXCEPTION_RATE = 0.3

  var calculator = document.querySelector('.rpa-calculator')
  if (!calculator) return

  var labels = JSON.parse(calculator.dataset.labels)
  var language = document.documentElement.lang
  var inputs = Array.from(calculator.querySelectorAll('input'))
  var verdict = calculator.querySelector('[data-verdict]')
  var advice = calculator.querySelector('[data-advice]')

  function show(name, text) {
    calculator.querySelector('[data-result="' + name + '"]').textContent = text
  }

  function hours(value) {
    return value.toLocaleString(language, { maximumFractionDigits: 1 })
  }

  function money(value) {
    return value.toLocaleString(language, {
      style: 'currency',
      currency: labels.currency,
      maximumFractionDigits: 0,
    })
  }

  function months(count) {
    var text = count === 1 ? labels.months.one : labels.months.other
    return text.replace('{count}', count.toLocaleString(language))
  }

  // Exceptions stay with a person, so only the rest of the items save time.
  function estimate(values, exceptionRate) {
    var saved = ((values.volume * values.minutes) / 60) * (1 - exceptionRate)
    var net = saved * values.hourlyCost - values.maintenance
    // The first month in which the investment is paid back.
    var payback = net > 0 ? Math.max(1, Math.ceil(values.development / net)) : Infinity
    return { hours: saved, net: net, payback: payback }
  }

  function decide(values, result) {
    // An agent only helps where the process would pay off without exceptions.
    if (values.exceptions / 100 >= EXCEPTION_RATE && estimate(values, 0).payback <= PAYBACK_MONTHS)
      return 'agent'
    if (result.payback <= PAYBACK_MONTHS) return 'automate'
    return result.payback === Infinity ? 'never' : 'wait'
  }

  function update() {
    var values = {}
    var isValid = true
    inputs.forEach(function (input) {
      values[input.name] = input.valueAsNumber
      var isFilled = input.validity.valid && !isNaN(input.valueAsNumber)
      input.setAttribute('aria-invalid', String(!isFilled))
      if (!isFilled) isValid = false
    })
    calculator.classList.toggle('is-invalid', !isValid)
    if (!isValid) {
      ;['hours', 'net', 'payback'].forEach(function (name) {
        show(name, '?')
      })
      verdict.textContent = labels.invalid.title
      advice.textContent = labels.invalid.text
      return
    }

    var result = estimate(values, values.exceptions / 100)
    var paybackText = result.payback === Infinity ? labels.noPayback : months(result.payback)
    var text = labels.verdicts[decide(values, result)]
    show('hours', hours(result.hours))
    show('net', money(result.net))
    show('payback', paybackText)
    verdict.textContent = text.title
    advice.textContent = text.text.replace('{months}', paybackText)
  }

  calculator.addEventListener('input', update)
  update()
  calculator.hidden = false
})()
