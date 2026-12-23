import { profile } from '../data'
import { LANGUAGES, useLanguage } from '../language'
import Symbol from './Symbol'

// Frame of the article pages. They are static HTML with no script of their
// own, so everything here works with plain links.
export default function ArticleShell({ alternates, children }) {
  const { language, t } = useLanguage()
  const home = LANGUAGES.find(({ code }) => code === language).path

  return (
    <>
      <header className="article-nav">
        <a href={home} className="article-nav__brand" aria-label={profile.name}>
          <Symbol className="navbar__symbol" />
        </a>
        <nav>
          <a href={`${home}articles/`}>{t.articlesUi.title}</a>
          <a href={`${home}#contato`}>{t.articlesUi.contact}</a>
        </nav>
        {alternates.length > 1 && (
          <div className="lang-switch" role="group" aria-label={t.ui.language}>
            {alternates.map(({ code, path }) => {
              const { label, name } = LANGUAGES.find((other) => other.code === code)
              return (
                <a
                  key={code}
                  href={path}
                  lang={code}
                  hrefLang={code}
                  title={name}
                  aria-label={name}
                  aria-current={code === language ? 'true' : undefined}
                >
                  {label}
                </a>
              )
            })}
          </div>
        )}
      </header>
      <main className="article-page">{children}</main>
      <footer className="article-footer">
        <p>
          {t.articlesUi.writtenBy} <a href={home}>{profile.name}</a>, {t.role}
        </p>
        <p>
          <a href={profile.linkedin}>LinkedIn</a> · <a href={profile.github}>GitHub</a>
        </p>
      </footer>
    </>
  )
}
