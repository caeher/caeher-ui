import pkg from "../../../package.json"

const repoUrl = pkg.repository.url.replace(/^git\+/, "").replace(/\.git$/, "")

export const SITE_LINKS = {
  npm: "https://www.npmjs.com/package/@caeher/ui",
  repo: repoUrl,
  issues: pkg.bugs.url,
} as const

export const NAV_LINKS = [
  { label: "Inicio", href: "#inicio" },
  { label: "Componentes", href: "#button" },
  { label: "npm", href: SITE_LINKS.npm },
  { label: "GitHub", href: SITE_LINKS.repo },
] as const