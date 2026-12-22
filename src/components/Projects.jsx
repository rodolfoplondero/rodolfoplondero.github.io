import { useLanguage } from '../language'
import Reveal from './Reveal'
import { ExternalLinkIcon, GitHubIcon } from '../icons'
import {
  AutomationGridIllustration,
  ComponentTreeIllustration,
  IntegrationHubIllustration,
} from '../illustrations'

const illustrations = [AutomationGridIllustration, IntegrationHubIllustration, ComponentTreeIllustration]

export default function Projects() {
  const { t, sectionLabel } = useLanguage()

  return (
    <section id="projetos" className="section">
      <Reveal as="p" className="queue-tag">
        QUEUE: {sectionLabel('projetos').toUpperCase()}
      </Reveal>
      <Reveal as="h2" className="section__title">
        {sectionLabel('projetos')}
      </Reveal>
      <div className="projects">
        {t.projects.map((project, i) => {
          const Illustration = illustrations[i % illustrations.length]
          return (
            <Reveal key={i} as="article" className="project-card" delay={i * 100}>
              <div className="project-card__cover">
                <Illustration />
              </div>
              <div className="project-card__body">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <ul className="project-card__tags">
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                {project.repo || project.demo ? (
                  <div className="project-card__links">
                    {project.repo && (
                      <a href={project.repo} target="_blank" rel="noreferrer">
                        <GitHubIcon className="icon" />
                        {t.ui.code}
                      </a>
                    )}
                    {project.demo && (
                      <a href={project.demo} target="_blank" rel="noreferrer">
                        <ExternalLinkIcon className="icon" />
                        {project.demoLabel ?? 'Demo'}
                      </a>
                    )}
                  </div>
                ) : (
                  <p className="project-card__note">{t.ui.confidential}</p>
                )}
              </div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
