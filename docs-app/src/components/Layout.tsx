import * as React from "react"
import { Outlet, useLocation, useNavigate } from "react-router"
import { NavBar } from "../../../src"
import { BASENAME, NAV_LINKS, SITE_LINKS, withBase } from "../lib/site-links"
import { ScrollManager } from "./ScrollManager"
import { Sidebar } from "./Sidebar"

/**
 * Intercepta clics en `<a>` internos (p. ej. los del `NavBar` de la librería,
 * que no conoce el router) y los convierte en navegación del cliente.
 */
function useInternalLinkNavigation() {
  const navigate = useNavigate()
  return React.useCallback(
    (event: React.MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const anchor = (event.target as HTMLElement).closest("a")
      if (!anchor || (anchor.target && anchor.target !== "_self") || anchor.hasAttribute("download")) return
      const url = new URL(anchor.href, window.location.href)
      if (url.origin !== window.location.origin) return
      if (BASENAME && url.pathname !== BASENAME && !url.pathname.startsWith(`${BASENAME}/`)) return
      event.preventDefault()
      navigate(`${url.pathname.slice(BASENAME.length) || "/"}${url.search}${url.hash}`)
    },
    [navigate]
  )
}

export function Layout() {
  const onClick = useInternalLinkNavigation()
  const { pathname } = useLocation()
  const showSidebar = pathname.startsWith("/docs") || pathname.startsWith("/components")

  return (
    <div onClick={onClick} className="min-h-screen">
      <ScrollManager />
      <NavBar
        className="sticky top-0 z-40 px-6"
        homeHref={withBase("/")}
        links={NAV_LINKS}
        cta={{ label: "Issues", href: SITE_LINKS.issues }}
      />
      <div className="mx-auto flex max-w-[1200px] items-start gap-10 px-6 pb-20">
        {showSidebar && <Sidebar className="sticky top-[99px] hidden max-h-[calc(100vh-120px)] w-52 shrink-0 overflow-y-auto pt-8 md:grid" />}
        <main className="min-w-0 flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
