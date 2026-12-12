import { afterEach, describe, expect, it } from "vitest"
import { cleanup, render } from "@testing-library/react"
import { TooltipProvider } from "../src"
import { CONTENT_SLUGS, loadComponentDoc } from "../docs-app/src/content/components/load"
import { unknownManualProps, type GeneratedApi } from "../docs-app/src/content/components/api"
import generatedApi from "../docs-app/src/content/components/api.generated.json"
import type { ComponentDoc } from "../docs-app/src/content/components/types"
import { COMPONENT_PAGES } from "../docs-app/src/lib/registry"

afterEach(cleanup)

/** Contenido manual sin combinar con los tipos generados. */
const manualDocs = import.meta.glob<ComponentDoc>("../docs-app/src/content/components/*/index.tsx", {
  eager: true,
  import: "default",
})
const exampleSources = import.meta.glob<string>("../docs-app/src/content/components/*/examples/*.tsx", {
  query: "?raw",
  import: "default",
})

describe("API Reference generada desde los tipos", () => {
  const data = generatedApi as GeneratedApi

  it("cubre los componentes exportados", () => {
    for (const name of ["Accordion", "AccordionItem", "Button", "DropdownMenuContent"]) {
      expect(data.components[name], name).toBeDefined()
    }
    expect(data.components.Accordion.props.find((p) => p.name === "type")).toMatchObject({
      type: '"multiple" | "single"',
      required: true,
      from: "Radix UI",
    })
  })

  it("las props documentadas a mano existen en los tipos de dist/index.d.ts", () => {
    const stale = Object.entries(manualDocs).flatMap(([file, doc]) =>
      doc.api.flatMap((api) => unknownManualProps(api, data).map((prop) => `${file.split("/").at(-2)} › ${api.name}.${prop}`))
    )
    expect(stale).toEqual([])
  })
})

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
      expect(example.code).toContain(`from "${doc.importFrom ?? "@caeher/ui"}"`)
      const sourcePath = `../docs-app/src/content/components/${slug}/examples/${example.id}.tsx`
      const loadSource = exampleSources[sourcePath]
      expect(loadSource, sourcePath).toBeDefined()
      expect(example.code).toBe((await loadSource!()).replace(/\r\n/g, "\n").trimEnd())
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
