import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import LanguageProvider from './components/LanguageProvider.jsx'
import { languageFromPath } from './language'
import './index.css'

const root = document.getElementById('root')
const app = (
  <React.StrictMode>
    <LanguageProvider initialLanguage={languageFromPath(window.location.pathname)}>
      <App />
    </LanguageProvider>
  </React.StrictMode>
)

// The build fills #root (scripts/prerender.js); the dev server leaves it empty.
if (root.firstElementChild) ReactDOM.hydrateRoot(root, app)
else ReactDOM.createRoot(root).render(app)
