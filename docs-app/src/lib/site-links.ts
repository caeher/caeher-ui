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

export const NAV_LINKS = [
  { label: "Docs", href: withBase("/docs/introduction") },
  { label: "Componentes", href: withBase("/components") },
  { label: "npm", href: SITE_LINKS.npm },
  { label: "GitHub", href: SITE_LINKS.repo },
]
