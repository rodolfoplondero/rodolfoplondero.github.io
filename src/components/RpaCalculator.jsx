import { useLanguage } from '../language'

const FIELDS = ['volume', 'minutes', 'exceptions', 'hourlyCost', 'development', 'maintenance']
const RESULTS = ['hours', 'net', 'payback']

// Goes where an article has the comment `<!-- rpa-calculator -->`. Static, and
// hidden until article-calculator.js, which does the math, is running.
export default function RpaCalculator() {
  const { t } = useLanguage()
  const { title, intro, fields, results, ...labels } = t.articlesUi.calculator

  return (
    <section
      className="article-tool rpa-calculator"
      aria-label={title}
      hidden
      data-labels={JSON.stringify(labels)}
    >
      <p className="article-tool__intro">{intro}</p>
      <div className="rpa-calculator__fields">
        {FIELDS.map((name) => (
          <label key={name}>
            <span>{fields[name].label}</span>
            <input
              type="number"
              inputMode="decimal"
              name={name}
              min="0"
              max={name === 'exceptions' ? 100 : 1e9}
              step="any"
              defaultValue={fields[name].example}
              autoComplete="off"
            />
          </label>
        ))}
      </div>
      <div className="article-tool__verdict" role="status">
        <p data-verdict />
        <p data-advice />
      </div>
      <dl className="article-tool__results">
        {RESULTS.map((name) => (
          <div key={name}>
            <dt>{results[name]}</dt>
            <dd data-result={name} />
          </div>
        ))}
      </dl>
    </section>
  )
}
