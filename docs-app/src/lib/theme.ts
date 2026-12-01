import * as React from "react"

export type Theme = "dark" | "light"

/** Clave de `localStorage`; el script inline de `index.html` la lee antes de pintar. */
export const THEME_STORAGE_KEY = "caeher-docs-theme"
const THEME_CHANGE_EVENT = "caeher-docs-theme-change"

function currentTheme(): Theme {
  return document.documentElement.classList.contains("light") ? "light" : "dark"
}

function applyTheme(theme: Theme) {
  const root = document.documentElement
  root.classList.toggle("light", theme === "light")
  root.classList.toggle("dark", theme === "dark")
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme)
  } catch {
    // Almacenamiento no disponible (modo privado): el tema dura lo que la pestaña.
  }
  window.dispatchEvent(new Event(THEME_CHANGE_EVENT))
}

/** Tema de la documentación (oscuro por defecto; el claro es solo de la docs). */
export function useTheme() {
  const [theme, setTheme] = React.useState<Theme>(currentTheme)
  const toggle = React.useCallback(() => {
    setTheme(currentTheme() === "dark" ? "light" : "dark")
  }, [])

  React.useEffect(() => {
    const syncTheme = () => setTheme(currentTheme())
    window.addEventListener(THEME_CHANGE_EVENT, syncTheme)
    return () => window.removeEventListener(THEME_CHANGE_EVENT, syncTheme)
  }, [])

  // Sincroniza el DOM fuera del updater (los updaters deben ser puros).
  React.useEffect(() => {
    if (theme !== currentTheme()) applyTheme(theme)
  }, [theme])
  return { theme, toggle }
}
