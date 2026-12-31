import * as React from "react"
import { useLocation } from "react-router"
import pkg from "../../../package.json"
import { getPageMetadata } from "../lib/metadata"

// La define vite.config.docs.ts; en los tests no existe y se usa `homepage`.
const SITE_BASE: string = import.meta.env.VITE_SITE_URL ?? pkg.homepage

function setMeta(attribute: "name" | "property", key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`)
  if (!element) {
    element = document.createElement("meta")
    element.setAttribute(attribute, key)
    document.head.append(element)
  }
  element.content = content
}

function setCanonical(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!link) {
    link = document.createElement("link")
    link.rel = "canonical"
    document.head.append(link)
  }
  link.href = href
}

export function PageMeta() {
  const { pathname } = useLocation()

  React.useEffect(() => {
    const page = getPageMetadata(pathname)
    const canonicalUrl = new URL(page.path.slice(1), SITE_BASE).href
    const imageUrl = new URL("og-image.png", SITE_BASE).href

    document.title = page.title
    setMeta("name", "description", page.description)
    setMeta("property", "og:site_name", "Caeher UI")
    setMeta("property", "og:type", "website")
    setMeta("property", "og:title", page.title)
    setMeta("property", "og:description", page.description)
    setMeta("property", "og:url", canonicalUrl)
    setMeta("property", "og:image", imageUrl)
    setMeta("property", "og:image:alt", "Caeher UI: componentes React y bloques para interfaces web")
    setMeta("name", "twitter:card", "summary_large_image")
    setMeta("name", "twitter:title", page.title)
    setMeta("name", "twitter:description", page.description)
    setMeta("name", "twitter:image", imageUrl)
    setCanonical(canonicalUrl)

    if (page.noindex) setMeta("name", "robots", "noindex, follow")
    else document.head.querySelector('meta[name="robots"]')?.remove()
  }, [pathname])

  return null
}

