import { useLanguage } from '../language'
import Reveal from './Reveal'

export default function About() {
  const { t, sectionLabel } = useLanguage()

  return (
    <section id="sobre" className="section">
      <Reveal as="p" className="queue-tag">
        QUEUE: {sectionLabel('sobre').toUpperCase()}
      </Reveal>
      <Reveal as="h2" className="section__title">
        {t.ui.aboutTitle}
      </Reveal>
      <Reveal className="about" delay={100}>
        <p>{t.about}</p>
        <p className="about__location">📍 {t.location}</p>
      </Reveal>
    </section>
  )
}
