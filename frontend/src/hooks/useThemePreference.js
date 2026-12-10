import { useEffect, useState } from 'react'

export default function useThemePreference() {
  const [theme, setTheme] = useState(() => {
    try {
      return window.localStorage.getItem('toolbox-theme') === 'dark' ? 'dark' : 'light'
    } catch {
      return 'light'
    }
  })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      window.localStorage.setItem('toolbox-theme', theme)
    } catch {
      // The selected theme remains active for the current page.
    }
  }, [theme])

  const toggleTheme = () => setTheme((current) => current === 'light' ? 'dark' : 'light')

  return { theme, toggleTheme }
}