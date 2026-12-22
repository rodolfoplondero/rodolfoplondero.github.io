import { useEffect, useState } from 'react'

function getInitialTheme() {
  try {
    const stored = localStorage.getItem('theme')
    if (stored === 'light' || stored === 'dark') return stored
  } catch {
    // Storage can be blocked; follow the system.
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export default function useTheme() {
  // The prerendered HTML cannot know the visitor's theme, so the switch starts
  // as light and is corrected on mount. The page colors do not flash: the
  // inline script in index.html and the CSS media query set them before paint.
  const [theme, setTheme] = useState('light')

  useEffect(() => setTheme(getInitialTheme()), [])

  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    document.documentElement.dataset.theme = next
    try {
      localStorage.setItem('theme', next)
    } catch {
      // Not remembered, but the switch still works for this visit.
    }
  }

  return [theme, toggle]
}
