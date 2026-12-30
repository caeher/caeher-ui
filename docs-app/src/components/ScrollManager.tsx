import * as React from "react"
import { useLocation } from "react-router"

/**
 * Al cambiar de ruta vuelve al inicio; si la URL trae `#ancla`, desplaza hasta
 * ese elemento (reintentando un momento por si la página aún se está descargando).
 */
/** Tiempo máximo (ms) para que aparezca el ancla: las páginas se cargan bajo demanda. */
const ANCHOR_TIMEOUT = 3000

export function ScrollManager() {
  const { pathname, hash } = useLocation()

  React.useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0 })
      return
    }
    const id = decodeURIComponent(hash.slice(1))
    let frame = 0
    const deadline = performance.now() + ANCHOR_TIMEOUT
    const tryScroll = () => {
      const el = document.getElementById(id)
      if (el) {
        el.scrollIntoView({ block: "start" })
      } else if (performance.now() < deadline) {
        frame = requestAnimationFrame(tryScroll)
      }
    }
    tryScroll()
    return () => cancelAnimationFrame(frame)
  }, [pathname, hash])

  return null
}
