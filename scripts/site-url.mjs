/**
 * URL pública del sitio, con barra final. Orden de preferencia:
 * 1. `SITE_URL`: en CI la entrega `actions/configure-pages`, que conoce el dominio personalizado.
 * 2. `GITHUB_REPOSITORY`: `https://<owner>.github.io/<repo>/`.
 * 3. `homepage` de package.json.
 */
export function resolveSiteUrl(homepage, env = process.env) {
  const [owner, name] = (env.GITHUB_REPOSITORY ?? "").split("/")
  const value = env.SITE_URL || (owner && name ? `https://${owner}.github.io/${name}/` : homepage)
  const url = new URL(value.endsWith("/") ? value : `${value}/`)
  // Pages informa `http://` mientras "Enforce HTTPS" está desactivado; las URLs canónicas van siempre en https.
  url.protocol = "https:"
  return url.href
}
