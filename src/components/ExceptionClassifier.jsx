import { useLanguage } from '../language'

const RESULTS = ['again', 'owner']

// Goes where an article has the comment `<!-- exception-classifier -->`. Static,
// and hidden until article-classifier.js, which picks the answer, is running.
// The first option of each question starts selected.
export default function ExceptionClassifier() {
  const { t } = useLanguage()
  const { title, intro, questions, results, outcomes } = t.articlesUi.classifier

  return (
    <section
      className="article-tool exception-classifier"
      aria-label={title}
      hidden
      data-outcomes={JSON.stringify(outcomes)}
    >
      <p className="article-tool__intro">{intro}</p>
      {Object.entries(questions).map(([name, { label, options }]) => (
        <fieldset key={name}>
          <legend>{label}</legend>
          <div className="exception-classifier__options">
            {Object.entries(options).map(([value, text], index) => (
              <label key={value}>
                <input
                  type="radio"
                  name={name}
                  value={value}
                  defaultChecked={index === 0}
                  autoComplete="off"
                />
                <span>{text}</span>
              </label>
            ))}
          </div>
        </fieldset>
      ))}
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
