import { useLanguage } from '../language'
import Reveal from './Reveal'
import { MonitorIcon, ServerIcon, TerminalIcon } from '../icons'

const icons = { monitor: MonitorIcon, terminal: TerminalIcon, server: ServerIcon }

export default function Skills() {
  const { t, sectionLabel } = useLanguage()

  return (
    <section id="skills" className="section">
      <Reveal as="p" className="queue-tag">
        QUEUE: {sectionLabel('skills').toUpperCase()}
      </Reveal>
      <Reveal as="h2" className="section__title">
        {sectionLabel('skills')}
      </Reveal>
      <div className="skills">
        {t.skills.map((group, i) => {
          const Icon = icons[group.icon] ?? TerminalIcon
          return (
            <Reveal key={i} className="skills__group" delay={i * 100}>
              <h3>
                <Icon className="icon" />
                {group.category}
              </h3>
              <ul>
                {group.items.map((item, j) => (
                  <li key={item} style={{ '--stagger': j }}>
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
