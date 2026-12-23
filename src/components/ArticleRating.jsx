import { analytics } from '../data'
import { StarIcon } from '../icons'
import { useLanguage } from '../language'

// Hidden until article-engagement.js, which sends the vote, is running. Each
// star is a GoatCounter event, so the average comes from the five counts.
export default function ArticleRating({ path }) {
  const { t } = useLanguage()
  const labels = t.articlesUi.rating
  if (!analytics.goatCounterCode) return null

  return (
    <section
      className="article-rating"
      aria-labelledby="rating-title"
      hidden
      data-path={path}
      data-one={labels.average.one}
      data-other={labels.average.other}
      data-thanks={labels.thanks}
      data-failed={labels.failed}
    >
      <h2 id="rating-title">{labels.title}</h2>
      <div className="article-rating__stars" role="group" aria-labelledby="rating-title">
        {labels.stars.map((label, index) => (
          <button key={label} type="button" aria-label={label} title={label} data-stars={index + 1}>
            <StarIcon />
          </button>
        ))}
      </div>
      <p className="article-rating__average" />
      <p className="article-rating__status" role="status" />
    </section>
  )
}
