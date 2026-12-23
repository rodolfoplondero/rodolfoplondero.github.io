import { profile } from '../data'
import { useLanguage } from '../language'
import { DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon } from '../icons'

export default function Hero() {
  const { t } = useLanguage()

  return (
    <section id="top" className="hero">
      <div className="hero__dots" aria-hidden="true" />
      <svg className="hero__motif" viewBox="0 0 600 600" aria-hidden="true">
        <polygon points="600,0 600,600 0,600" fill="var(--color-motif)" />
        <polygon points="600,468 600,600 468,600" fill="var(--color-accent)" />
      </svg>

      <div className="hero__inner">
        <div className="hero__content">
          {/* Keyed by the text, so it is typed again when the language changes. */}
          <p className="overline">
            <span key={t.role} className="typed" style={{ '--type-chars': t.role.length }}>
              <span className="typed__text">{t.role}</span>
            </span>
          </p>
          <h1>{profile.name}</h1>
          <p className="hero__tagline">{t.tagline}</p>

          <div className="hero__actions">
            <a className="btn btn--primary" href="#projetos">
              {t.ui.viewProjects}
            </a>
            {t.resumeUrl && (
              <a className="btn btn--ghost" href={t.resumeUrl}>
                <DownloadIcon className="icon" />
                {t.ui.downloadResume}
              </a>
            )}
          </div>

          <div className="hero__social">
            <a href={profile.github} target="_blank" rel="noreferrer">
              <GitHubIcon className="icon" />
              GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              <LinkedInIcon className="icon" />
              LinkedIn
            </a>
            <a href={`mailto:${profile.email}`}>
              <MailIcon className="icon" />
              Email
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
