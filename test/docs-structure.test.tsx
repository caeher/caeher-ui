import * as React from "react"
import { afterEach, describe, expect, it, vi } from "vitest"
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react"
import { Link, MemoryRouter, Route, Routes } from "react-router"
import { SidebarProvider, TooltipProvider } from "../src"
import { DocsNav } from "../docs-app/src/components/DocsNav"
import { PageFooter } from "../docs-app/src/components/PageFooter"
import { SectionLinks } from "../docs-app/src/components/SectionLinks"
import { loadComponentDoc } from "../docs-app/src/content/components/load"
import { COMMAND_HEADING_INDEX } from "../docs-app/src/lib/command-search"
import { ignoreInertScroll } from "../docs-app/src/lib/inert-scroll"
import { COMPONENT_CATEGORIES, COMPONENT_PAGES, DOC_PAGES, DOCS_SECTIONS, sectionFor } from "../docs-app/src/lib/registry"
import { ComponentPage } from "../docs-app/src/pages/ComponentPage"

afterEach(cleanup)

function renderNav(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <SidebarProvider>
        <DocsNav />
        <Link to="/components/table">Ir a Table</Link>
      </SidebarProvider>
    </MemoryRouter>
  )
}

const trigger = (name: string) => screen.getByRole("button", { name: new RegExp(`^${name}`) })

describe("secciones de la documentación", () => {
  it("cada página aparece una sola vez y en la sección de su ruta", () => {
    const items = DOCS_SECTIONS.flatMap((section) => section.groups.flatMap((group) => group.items.map((item) => ({ section, item }))))
    expect(new Set(items.map(({ item }) => item.path)).size).toBe(items.length)
    for (const { section, item } of items) expect(sectionFor(item.path), item.path).toBe(section)
    expect(items.filter(({ item }) => item.kind === "doc")).toHaveLength(DOC_PAGES.length)
    // Más la página del índice.
    expect(items.filter(({ item }) => item.kind === "component")).toHaveLength(COMPONENT_PAGES.length + 1)
    for (const category of COMPONENT_CATEGORIES) expect(COMPONENT_PAGES.some((page) => page.category === category), category).toBe(true)
  })

  it("no asigna sección a la landing ni a rutas que solo comparten prefijo", () => {
    expect(sectionFor("/")).toBeUndefined()
    expect(sectionFor("/components-old")).toBeUndefined()
  })

  it("el header marca la sección en todas sus páginas", () => {
    render(<MemoryRouter initialEntries={["/components/dialog"]}><SectionLinks variant="bar" label="Secciones" /></MemoryRouter>)
    expect(screen.getByRole("link", { name: "Componentes" }).getAttribute("aria-current")).toBe("true")
    expect(screen.getByRole("link", { name: "Guías" }).getAttribute("aria-current")).toBeNull()
  })
})

describe("sidebar", () => {
  it("muestra solo la sección actual y abre el grupo de la página", () => {
    renderNav("/components/dialog")
    expect(screen.getByRole("navigation", { name: "Componentes" })).toBeTruthy()
    expect(screen.queryByRole("link", { name: "Instalación" })).toBeNull()
    expect(screen.getByRole("link", { name: "Dialog" }).getAttribute("aria-current")).toBe("page")
    expect(trigger("Superposiciones").getAttribute("aria-expanded")).toBe("true")
    expect(trigger("Datos").getAttribute("aria-expanded")).toBe("false")
    expect(screen.queryByRole("link", { name: "Table" })).toBeNull()
  })

  it("al navegar abre el grupo nuevo sin cerrar el anterior, y respeta lo que se pliega a mano", () => {
    renderNav("/components/dialog")
    fireEvent.click(screen.getByRole("link", { name: "Ir a Table" }))
    expect(screen.getByRole("link", { name: "Table" }).getAttribute("aria-current")).toBe("page")
    expect(trigger("Superposiciones").getAttribute("aria-expanded")).toBe("true")
    fireEvent.click(trigger("Superposiciones"))
    expect(screen.queryByRole("link", { name: "Dialog" })).toBeNull()
  })

  it("filtra por nombre sin distinguir acentos ni mayúsculas y avisa si no hay resultados", () => {
    renderNav("/components")
    const filter = screen.getByRole("searchbox", { name: "Filtrar componentes" })
    fireEvent.change(filter, { target: { value: "DIÁLOG" } })
    expect(screen.getByRole("link", { name: "AlertDialog" })).toBeTruthy()
    expect(screen.queryByRole("button", { name: /^Datos/ })).toBeNull()
    fireEvent.change(filter, { target: { value: "zzz" } })
    expect(screen.getByRole("status").textContent).toContain("Sin resultados")
  })

  it("las guías no tienen filtro ni grupos plegables", () => {
    renderNav("/docs/theming")
    expect(screen.queryByRole("searchbox")).toBeNull()
    expect(screen.getByRole("link", { name: "Tematización" }).getAttribute("aria-current")).toBe("page")
    expect(screen.getByRole("link", { name: "Changelog" })).toBeTruthy()
  })
})

describe("paginación", () => {
  it("no cruza de una sección a otra", () => {
    render(<MemoryRouter initialEntries={["/docs/changelog"]}><PageFooter title="Changelog" sourcePath="CHANGELOG.md" /></MemoryRouter>)
    const pager = within(screen.getByRole("navigation", { name: "Paginación" }))
    expect(pager.getByRole("link", { name: /Anterior/ })).toBeTruthy()
    expect(pager.queryByRole("link", { name: /Siguiente/ })).toBeNull()
  })
})

describe("página de componente", () => {
  // `ai-loader` tiene un solo ejemplo: no debe quedar una sección «Ejemplos» vacía.
  it.each(["button", "dialog", "ai-loader"])("%s: demo primero y mismas anclas que el buscador", async (slug) => {
    await loadComponentDoc(slug)
    await React.act(async () => {
      render(
        <MemoryRouter initialEntries={[`/components/${slug}`]}>
          <TooltipProvider>
            <React.Suspense>
              <Routes><Route path="/components/:slug" element={<ComponentPage />} /></Routes>
            </React.Suspense>
          </TooltipProvider>
        </MemoryRouter>
      )
    })
    await vi.waitFor(() => expect(document.querySelector("h1")).toBeTruthy())
    const anchors = [...document.querySelectorAll("[data-toc]")].map((heading) => heading.id)
    expect(anchors[0]).toBe("vista-previa")
    expect(anchors[1]).toMatch(/^ejemplo-/)
    const indexed = COMMAND_HEADING_INDEX.filter((item) => item.path.startsWith(`/components/${slug}#`)).map((item) => item.path.split("#")[1])
    expect(indexed).toEqual(anchors)
    expect(anchors.includes("ejemplos")).toBe(slug !== "ai-loader")
  })
})

describe("miniaturas inertes", () => {
  it("su contenido no desplaza la página; el resto sí", () => {
    const original = Element.prototype.scrollIntoView
    const scroll = vi.fn()
    Element.prototype.scrollIntoView = scroll
    try {
      ignoreInertScroll()
      document.body.innerHTML = '<div inert><p id="dentro"></p></div><p id="fuera"></p>'
      document.getElementById("dentro")!.scrollIntoView()
      expect(scroll).not.toHaveBeenCalled()
      document.getElementById("fuera")!.scrollIntoView({ block: "nearest" })
      expect(scroll).toHaveBeenCalledWith({ block: "nearest" })
    } finally {
      Element.prototype.scrollIntoView = original
      document.body.innerHTML = ""
    }
  })
})
