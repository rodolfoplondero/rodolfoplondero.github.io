import { profile, analytics } from '../data'
import { findLanguage, useLanguage } from '../language'
import useMounted from '../hooks/useMounted'
import useViewCount from '../hooks/useViewCount'

export default function Footer() {
  const { language, t } = useLanguage()
  const mounted = useMounted()
  // Of this page. GoatCounter's site total would include the reads and ratings.
  const views = useViewCount(analytics.goatCounterCode, findLanguage(language).path)

  return (
    <footer className="footer">
      <p>
        © {mounted && `${new Date().getFullYear()} `}
        {profile.name}. {t.ui.rights}
      </p>
      {views && (
        <p>{t.articlesUi.views[views === '1' ? 'one' : 'other'].replace('{count}', views)}</p>
      )}
    </footer>
  )
}
