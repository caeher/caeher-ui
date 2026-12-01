import pkg from "../../../package.json"

const repoUrl = pkg.repository.url.replace(/^git\+/, "").replace(/\.git$/, "")

/** `base` de Vite sin barra final, p. ej. `/caeher-ui` (vacío si es `/`). */
export const BASENAME = import.meta.env.BASE_URL.replace(/\/$/, "")

/** Convierte una ruta interna (`/components/button`) en un href absoluto con el `base`. */
export function withBase(path: string): string {
  return `${BASENAME}${path.startsWith("/") ? path : `/${path}`}`
}

export const SITE_LINKS = {
  npm: "https://www.npmjs.com/package/@caeher/ui",
  repo: repoUrl,
  issues: pkg.bugs.url,
} as const

/** Enlaces del header (los iconos de GitHub y npm van aparte). */
export const NAV_LINKS = [
  { label: "Docs", href: withBase("/docs/introduction") },
  { label: "Componentes", href: withBase("/components") },
  { label: "Bloques", href: withBase("/blocks") },
  { label: "Changelog", href: withBase("/docs/changelog") },
]

/** URL para editar un archivo del repo en GitHub. */
export function editUrl(filePath: string): string {
  return `${repoUrl}/edit/main/${filePath}`
}

/** URL para abrir un issue con el título prellenado. */
export function newIssueUrl(title: string): string {
  const base = SITE_LINKS.issues.replace(/\/$/, "")
  return `${base}/new?title=${encodeURIComponent(title)}`
}

/** URL para ver un archivo del repo en GitHub. */
export function sourceUrl(filePath: string): string {
  return `${repoUrl}/blob/main/${filePath}`
}
