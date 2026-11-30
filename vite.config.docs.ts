import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"
import { resolve } from "node:path"

const root = resolve(import.meta.dirname, "docs-app")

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
  plugins: [react(), tailwindcss()],
  base: pagesBase(),
  build: {
    outDir: resolve(import.meta.dirname, "docs-dist"),
    emptyOutDir: true,
  },
})