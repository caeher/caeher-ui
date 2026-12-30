import { afterEach, describe, expect, it } from "vitest"
import { readFileSync } from "node:fs"
import axe from "axe-core"
import { cleanup, render, waitFor } from "@testing-library/react"
import { App } from "../docs-app/src/App"
import { getPageMetadata } from "../docs-app/src/lib/metadata"

const darkTheme = readFileSync("src/styles/theme.css", "utf8")
const docsTheme = readFileSync("docs-app/src/index.css", "utf8")
const auditedRoutes = [
  { path: "/", heading: "Componentes con oficio, listos para producción." },
  { path: "/docs/introduction", heading: "Introducción" },
  { path: "/components", heading: "Componentes" },
  { path: "/components/button", heading: "Button" },
  { path: "/blocks", heading: "Bloques" },
  { path: "/blocks/comercio", heading: "Comercio" },
] as const
const auditCases = (["dark", "light"] as const).flatMap((themeClass) =>
  auditedRoutes.map((route) => ({ ...route, themeClass }))
)

afterEach(() => {
  cleanup()
  window.history.replaceState({}, "", "/")
  document.documentElement.classList.remove("light", "dark")
})

function cssBlock(source: string, selector: string) {
  const start = source.indexOf(`${selector} {`)
  if (start < 0) throw new Error(`No se encontró el bloque CSS ${selector}`)
  const open = source.indexOf("{", start)
  const close = source.indexOf("}", open)
  return source.slice(open + 1, close)
}

function cssColor(block: string, token: string) {
  const value = block.match(new RegExp(`--${token}:\\s*(#[0-9a-fA-F]{6})`))?.[1]
  if (!value) throw new Error(`No se encontró el token --${token}`)
  return value
}

function luminance(hex: string) {
  const channels = hex.slice(1).match(/.{2}/g)!.map((channel) => parseInt(channel, 16) / 255)
  const [r, g, b] = channels.map((channel) =>
    channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
  )
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function contrastRatio(foreground: string, background: string) {
  const [lighter, darker] = [luminance(foreground), luminance(background)].sort((a, b) => b - a)
  return (lighter + 0.05) / (darker + 0.05)
}

describe("accesibilidad y metadatos de documentación", () => {
  it.each([
    ["inicio", "/", "Caeher UI | Componentes React para producción"],
    ["documentación", "/docs/introduction", "Introducción | Documentación de Caeher UI"],
    ["catálogo", "/components", "Componentes | Caeher UI"],
    ["componente", "/components/button", "Button | Componentes de Caeher UI"],
    ["bloques", "/blocks", "Bloques | Caeher UI"],
  ])("define título y descripción para %s", (_name, path, title) => {
    const metadata = getPageMetadata(path)
    expect(metadata.title).toBe(title)
    expect(metadata.description.length).toBeGreaterThan(30)
    expect(metadata.noindex).toBeUndefined()
  })

  it("marca las rutas inexistentes para que no se indexen", () => {
    expect(getPageMetadata("/ruta-inexistente").noindex).toBe(true)
  })

  it.each([
    ["oscuro", cssBlock(darkTheme, ":root")],
    ["claro", cssBlock(docsTheme, "html.light")],
  ])("mantiene contraste WCAG AA en los pares de texto del tema %s", (_theme, tokens) => {
    const pairs = [
      ["foreground", "background"],
      ["muted-foreground", "background"],
      ["text-soft", "background"],
      ["text-dim", "background"],
      ["tag-foreground", "tag"],
      ["primary-foreground", "primary"],
      ["brand-foreground", "brand-subtle"],
      ["success", "success-subtle"],
      ["warning", "warning-subtle"],
      ["info", "info-subtle"],
    ] as const

    for (const [foreground, background] of pairs) {
      const ratio = contrastRatio(cssColor(tokens, foreground), cssColor(tokens, background))
      expect(ratio, `${foreground} sobre ${background}: ${ratio.toFixed(2)}:1`).toBeGreaterThanOrEqual(4.5)
    }
  })

  it.each(auditCases)("pasa axe WCAG A/AA en $path con el tema $themeClass", async ({ path, heading, themeClass }) => {
    await Promise.all([
      import("../docs-app/src/pages/DocPage"),
      import("../docs-app/src/pages/ComponentPage"),
      import("../docs-app/src/pages/ComponentsIndexPage"),
      import("../docs-app/src/pages/BlocksPage"),
      import("../docs-app/src/pages/BlockGroupPage"),
    ])
    document.documentElement.classList.add(themeClass)
    window.history.replaceState({}, "", path)
    render(<App />)
    // Consulta directa: findByRole recorre todo el DOM en cada reintento y agota el plazo
    // en páginas grandes cuando la suite completa corre en paralelo.
    await waitFor(
      () => expect([...document.querySelectorAll("h1")].map((h1) => h1.textContent?.trim())).toContain(heading),
      { timeout: 15000 }
    )
    const metadata = getPageMetadata(path)
    await waitFor(() => expect(document.title).toBe(metadata.title))
    expect(document.querySelector('meta[name="description"]')?.getAttribute("content")).toBe(metadata.description)
    expect(document.querySelector('meta[property="og:title"]')?.getAttribute("content")).toBe(metadata.title)
    expect(document.querySelector('link[rel="canonical"]')?.getAttribute("href")).toContain(path === "/" ? "caeher.github.io" : path)

    const results = await axe.run(document.body, {
      runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] },
      // jsdom has no layout or paint data; CSS token contrast is checked above.
      rules: { "color-contrast": { enabled: false } },
    })

    const violations = results.violations.map((violation) => ({
      path,
      id: violation.id,
      nodes: violation.nodes.map((node) => ({ target: node.target, html: node.html, summary: node.failureSummary })),
    }))
    expect(violations, JSON.stringify(violations, null, 2)).toEqual([])
  }, 30000)
})
