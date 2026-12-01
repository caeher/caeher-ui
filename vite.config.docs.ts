import { copyFileSync } from "node:fs"
import { defineConfig, type Plugin } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"
import { resolve } from "node:path"

const root = resolve(import.meta.dirname, "docs-app")
const outDir = resolve(import.meta.dirname, "docs-dist")

/**
 * GitHub Pages no soporta reescrituras SPA: sirve `404.html` para rutas que no
 * existen como archivo. Copiamos `index.html` para que `/components/button`
 * cargue la app y el router resuelva la ruta en el cliente.
 */
function spaFallback(): Plugin {
  return {
    name: "docs-spa-404-fallback",
    apply: "build",
    closeBundle() {
      copyFileSync(resolve(outDir, "index.html"), resolve(outDir, "404.html"))
    },
  }
}

function pagesBase(): string {
  const repo = process.env.GITHUB_REPOSITORY
  if (repo) {
    const name = repo.split("/")[1]
    if (name) return `/${name}/`
  }
  return "/caeher-ui/"
}

export default defineConfig({
  root,
  plugins: [react(), tailwindcss(), spaFallback()],
  base: pagesBase(),
  resolve: {
    // Los ejemplos importan desde `@caeher/ui`, igual que un proyecto real; aquí apunta al código fuente.
    alias: { "@caeher/ui": resolve(import.meta.dirname, "src/index.ts") },
  },
  build: {
    outDir,
    emptyOutDir: true,
  },
})