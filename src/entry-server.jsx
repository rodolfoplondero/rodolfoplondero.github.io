/* eslint-disable react-refresh/only-export-components -- build-time entry, never hot reloaded */
import { renderToString } from 'react-dom/server'
import App from './App.jsx'
import LanguageProvider from './components/LanguageProvider.jsx'

export { LANGUAGES } from './language'
export { SITE_URL, renderHead } from './seo'

export function render(code) {
  return renderToString(
    <LanguageProvider initialLanguage={code}>
      <App />
    </LanguageProvider>,
  )
}
