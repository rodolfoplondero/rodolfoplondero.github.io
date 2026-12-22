import { profile, analytics } from '../data'
import { useLanguage } from '../language'
import useMounted from '../hooks/useMounted'
import useViewCount from '../hooks/useViewCount'

export default function Footer() {
  const { t } = useLanguage()
  const mounted = useMounted()
  const views = useViewCount(analytics.goatCounterCode, analytics.countPath)

  return (
    <footer className="footer">
      <p>
        © {mounted && `${new Date().getFullYear()} `}
        {profile.name}. {t.ui.rights}
      </p>
      {views && (
        <p className="queue-tag queue-tag--views">
          VIEWS: <span className="queue-tag__count">{views}</span>
        </p>
      )}
    </footer>
  )
}
