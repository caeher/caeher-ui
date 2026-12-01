import { afterEach, describe, expect, it } from "vitest"
import { cleanup, render } from "@testing-library/react"
import { TooltipProvider } from "../src"
import { CONTENT_SLUGS, loadComponentDoc } from "../docs-app/src/content/components/load"
import { COMPONENT_PAGES } from "../docs-app/src/lib/registry"

afterEach(cleanup)

describe("contenido de la documentación de componentes", () => {
  const registered = COMPONENT_PAGES.map((p) => p.slug)

  it("cada página registrada tiene su carpeta de contenido y viceversa", () => {
    expect(registered.filter((slug) => !CONTENT_SLUGS.includes(slug))).toEqual([])
    expect(CONTENT_SLUGS.filter((slug) => !registered.includes(slug))).toEqual([])
  })

  it("los slugs del registro son únicos", () => {
    expect(new Set(registered).size).toBe(registered.length)
  })

  it.each(registered)("%s: contenido completo y ejemplos que renderizan", async (slug) => {
    const doc = await loadComponentDoc(slug)
    expect(doc).not.toBeNull()
    if (!doc) return
    expect(doc.source.length).toBeGreaterThan(0)
    expect(doc.imports.length).toBeGreaterThan(0)
    expect(doc.anatomy.trim()).not.toBe("")
    expect(doc.examples.length).toBeGreaterThan(0)
    expect(doc.api.length).toBeGreaterThan(0)

    for (const example of doc.examples) {
      expect(example.code).toContain('from "@caeher/ui"')
      const { Component } = example
      const { unmount } = render(
        <TooltipProvider>
          <Component />
        </TooltipProvider>
      )
      unmount()
    }
  })
})
