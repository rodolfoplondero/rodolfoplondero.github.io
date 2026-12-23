import { useState } from 'react'
import { useLanguage } from '../language'
import ExperienceDialog from './ExperienceDialog'
import Reveal from './Reveal'
import { AwardIcon, BriefcaseIcon, GraduationCapIcon } from '../icons'

export default function Resume() {
  const { t, sectionLabel } = useLanguage()
  const [selected, setSelected] = useState(null)

  return (
    <section id="curriculo" className="section">
      <Reveal as="h2" className="section__title">
        {sectionLabel('curriculo')}
      </Reveal>

      <div className="resume">
        <Reveal as="div" className="resume__column">
          <h3>
            <BriefcaseIcon className="icon" />
            {t.ui.experience}
          </h3>
          <ol className="timeline">
            {t.experience.map((item) => {
              const isActive = Boolean(item.current)
              return (
                <li key={`${item.role}-${item.company}`} className={isActive ? 'is-active' : ''}>
                  <span className="timeline__period">
                    {item.period}
                    {isActive && <span className="status-pill">{t.ui.active}</span>}
                  </span>
                  <strong>{item.role}</strong>
                  <span className="timeline__place">{item.company}</span>
                  <p>{item.description}</p>
                  {item.details && (
                    <button
                      type="button"
                      className="timeline__more"
                      aria-haspopup="dialog"
                      aria-label={`${t.ui.viewDetails}: ${item.role}, ${item.company}`}
                      onClick={() => setSelected(item)}
                    >
                      {t.ui.viewDetails}
                    </button>
                  )}
                </li>
              )
            })}
          </ol>
        </Reveal>

        <Reveal as="div" className="resume__column" delay={120}>
          <h3>
            <GraduationCapIcon className="icon" />
            {t.ui.education}
          </h3>
          <ol className="timeline">
            {t.education.map((item) => (
              <li key={`${item.degree}-${item.institution}`}>
                <span className="timeline__period">{item.period}</span>
                <strong>{item.degree}</strong>
                <span className="timeline__place">{item.institution}</span>
              </li>
            ))}
          </ol>

          <h3 className="resume__subheading">
            <AwardIcon className="icon" />
            {t.ui.certifications}
          </h3>
          <ol className="timeline">
            {t.certifications.map((item) => (
              <li key={item.name}>
                <strong>
                  <a href={item.url} target="_blank" rel="noreferrer">
                    {item.name}
                  </a>
                </strong>
                <span className="timeline__place">{item.issuer}</span>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>

      {selected && (
        <ExperienceDialog
          key={selected.company}
          item={selected}
          // Another entry may have been opened while this one was fading out.
          onClose={() => setSelected((current) => (current === selected ? null : current))}
        />
      )}
    </section>
  )
}
