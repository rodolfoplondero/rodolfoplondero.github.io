import { useMemo, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import Reveal from './Reveal'
import useGitHubStats from '../hooks/useGitHubStats'
import { profile } from '../data'
import { useLanguage } from '../language'
import { GitHubIcon, StarIcon } from '../icons'

const TOP_LANGUAGES = 8
const VISIBLE_REPOSITORIES = 5

// One accent for the main language and slate shades for the rest, by rank. The
// bar's tooltips and the legend name each language, so color carries no meaning
// of its own.
const SHADES = 6

function colourFor(name, languages) {
  const rank = languages.findIndex((language) => language.name === name)
  return `var(--shade-${rank === -1 ? SHADES : Math.min(rank + 1, SHADES)})`
}

const percent = (share) => `${(share * 100).toFixed(1)}%`

export default function Analytics() {
  const { t, sectionLabel } = useLanguage()
  const { status, data } = useGitHubStats()
  const [selected, setSelected] = useState(null)
  const [hovered, setHovered] = useState(null)
  const [sort, setSort] = useState('recent')

  const languages = useMemo(() => (data?.languages ?? []).slice(0, TOP_LANGUAGES), [data])

  const repositories = useMemo(() => {
    const all = data?.repositories ?? []
    const filtered = selected
      ? all.filter((repo) => Object.keys(repo.languages ?? {}).includes(selected))
      : all
    const sorted = [...filtered]
    if (sort === 'stars') sorted.sort((a, b) => b.stars - a.stars || a.name.localeCompare(b.name))
    if (sort === 'name') sorted.sort((a, b) => a.name.localeCompare(b.name))
    if (sort === 'recent') {
      sorted.sort((a, b) => String(b.pushed_at ?? '').localeCompare(String(a.pushed_at ?? '')))
    }
    return sorted
  }, [data, selected, sort])

  const active = hovered ?? selected

  // The section itself always renders: #analytics is an entry in `sections`,
  // so the navbar and the hero's ProcessFlow both link to it. Returning null
  // on a failed fetch would leave those pointing at nothing. Only the
  // data-dependent body is conditional.
  return (
    <section id="analytics" className="section">
      <Reveal as="h2" className="section__title">
        {sectionLabel('analytics')}
      </Reveal>

      {status !== 'ready' ? (
        <Reveal as="p" className="analytics__lead">
          {status === 'loading' ? (
            t.analytics.loading
          ) : (
            <>
              {t.analytics.errorBefore}
              <a href={profile.github} target="_blank" rel="noreferrer">
                {t.analytics.errorLink}
              </a>
              .
            </>
          )}
        </Reveal>
      ) : (
        <AnalyticsBody
          data={data}
          active={active}
          selected={selected}
          setSelected={setSelected}
          setHovered={setHovered}
          sort={sort}
          setSort={setSort}
          languages={languages}
          repositories={repositories}
        />
      )}
    </section>
  )
}

function AnalyticsBody({
  data,
  active,
  selected,
  setSelected,
  setHovered,
  sort,
  setSort,
  languages,
  repositories,
}) {
  const { t } = useLanguage()
  const labels = t.analytics
  const totals = data.profile
  const [expanded, setExpanded] = useState(false)
  const moreRef = useRef(null)
  const visible = expanded ? repositories : repositories.slice(0, VISIBLE_REPOSITORIES)
  const hiddenCount = repositories.length - VISIBLE_REPOSITORIES

  const toggleExpanded = () => {
    flushSync(() => setExpanded(!expanded))
    // Collapsing removes the rows above the button, which can leave the visitor
    // further down the page, so bring the button back into view.
    if (expanded) moreRef.current?.scrollIntoView({ block: 'center', behavior: 'instant' })
  }

  return (
    <>
      <Reveal as="p" className="analytics__lead">
        {labels.lead}
      </Reveal>

      <Reveal className="analytics">
        <ul className="analytics__totals">
          <li>
            {/* The feed only carries repositories that have code in them, so
                counting the list keeps this tile consistent with what is
                rendered below it rather than with the raw profile count. */}
            <span className="analytics__figure">{data.repositories.length}</span>
            <span className="analytics__label">{labels.repositories}</span>
          </li>
          <li>
            <span className="analytics__figure">{totals.stars}</span>
            <span className="analytics__label">{labels.stars}</span>
          </li>
          <li>
            <span className="analytics__figure">{totals.followers}</span>
            <span className="analytics__label">{labels.followers}</span>
          </li>
          <li>
            <span className="analytics__figure">{data.languages.length}</span>
            <span className="analytics__label">{labels.languages}</span>
          </li>
        </ul>

        <div className="analytics__bar" role="img" aria-label={labels.distribution}>
          {languages.map((language) => (
            <button
              key={language.name}
              type="button"
              className={`analytics__segment ${
                selected === language.name ? 'is-selected' : ''
              } ${active && active !== language.name ? 'is-dimmed' : ''}`}
              style={{
                width: percent(language.share),
                background: colourFor(language.name, languages),
              }}
              onMouseEnter={() => setHovered(language.name)}
              onMouseLeave={() => setHovered(null)}
              onFocus={() => setHovered(language.name)}
              onBlur={() => setHovered(null)}
              onClick={() =>
                setSelected((current) => (current === language.name ? null : language.name))
              }
              aria-pressed={selected === language.name}
              aria-label={`${language.name}, ${percent(language.share)}`}
            >
              <span className="analytics__tooltip" aria-hidden="true">
                {language.name} · {percent(language.share)}
              </span>
            </button>
          ))}
        </div>

        <ul className="analytics__legend">
          {languages.map((language) => (
            <li key={language.name}>
              <button
                type="button"
                className={selected === language.name ? 'is-selected' : ''}
                onMouseEnter={() => setHovered(language.name)}
                onMouseLeave={() => setHovered(null)}
                onClick={() =>
                  setSelected((current) => (current === language.name ? null : language.name))
                }
                aria-pressed={selected === language.name}
              >
                <span
                  className="analytics__dot"
                  style={{ background: colourFor(language.name, languages) }}
                />
                {language.name}
                <span className="analytics__share">{percent(language.share)}</span>
              </button>
            </li>
          ))}
        </ul>

        <div className="analytics__controls">
          <p className="analytics__filter" aria-live="polite">
            {selected ? (
              <>
                {labels.filtered(repositories.length)} <strong>{selected}</strong>
                <button
                  type="button"
                  className="analytics__clear"
                  onClick={() => setSelected(null)}
                >
                  {labels.clear}
                </button>
              </>
            ) : (
              labels.total(repositories.length)
            )}
          </p>
          <label className="analytics__sort">
            {labels.sortBy}
            <select value={sort} onChange={(event) => setSort(event.target.value)}>
              <option value="recent">{labels.sortRecent}</option>
              <option value="stars">{labels.sortStars}</option>
              <option value="name">{labels.sortName}</option>
            </select>
          </label>
        </div>

        <ul className="analytics__repos" id="analytics-repos">
          {visible.map((repo) => {
            const main = Object.entries(repo.languages ?? {}).sort((a, b) => b[1] - a[1])[0]
            return (
              <li key={repo.name}>
                <a href={repo.url} target="_blank" rel="noreferrer">
                  <span className="analytics__repo-name">
                    <GitHubIcon className="icon" />
                    {repo.name}
                  </span>
                  {repo.description && (
                    <span className="analytics__repo-desc">{repo.description}</span>
                  )}
                  <span className="analytics__repo-meta">
                    {main && (
                      <span className="analytics__repo-lang">
                        <span
                          className="analytics__dot"
                          style={{ background: colourFor(main[0], languages) }}
                        />
                        {main[0]}
                      </span>
                    )}
                    {repo.stars > 0 && (
                      <span className="analytics__repo-stars">
                        <StarIcon className="icon" />
                        {repo.stars}
                      </span>
                    )}
                  </span>
                </a>
              </li>
            )
          })}
        </ul>

        {hiddenCount > 0 && (
          <button
            ref={moreRef}
            type="button"
            className="btn btn--ghost analytics__more"
            onClick={toggleExpanded}
            aria-expanded={expanded}
            aria-controls="analytics-repos"
          >
            {expanded ? labels.showLess : labels.showMore(hiddenCount)}
          </button>
        )}
      </Reveal>
    </>
  )
}
