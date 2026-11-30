import * as React from "react"

/**
 * Mantiene montado un elemento hasta que termina su animación de salida.
 * Devuelve `true` mientras deba seguir en el DOM.
 */
export function usePresence(present: boolean, exitMs = 200): boolean {
  const [mounted, setMounted] = React.useState(present)

  React.useEffect(() => {
    if (present) {
      setMounted(true)
      return
    }
    const t = setTimeout(() => setMounted(false), exitMs)
    return () => clearTimeout(t)
  }, [present, exitMs])

  return present || mounted
}
