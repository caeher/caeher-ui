import * as React from "react"
import { afterEach, describe, expect, it, vi } from "vitest"
import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react"
import { MemoryRouter, Route, Routes, useLocation } from "react-router"
import { BLOCK_GROUPS, blockFile, BLOCKS, retiredGroupTarget } from "../docs-app/src/lib/blocks"
import { BlockGroupPage } from "../docs-app/src/pages/BlockGroupPage"
import { BlocksPage } from "../docs-app/src/pages/BlocksPage"
import { sectionId } from "../docs-app/src/lib/sections"
import { ComponentsIndexPage } from "../docs-app/src/pages/ComponentsIndexPage"

function Location() {
  const { pathname, hash } = useLocation()
  return <output data-testid="location">{pathname + hash}</output>
}

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

describe("catálogo de componentes", () => {
  it("filtra tarjetas con búsqueda y categoría y muestra miniaturas y estados recientes", () => {
    const { container } = render(<MemoryRouter><ComponentsIndexPage /></MemoryRouter>)
    const search = screen.getByRole("searchbox", { name: "Buscar componentes" })
    const category = screen.getByRole("combobox", { name: "Filtrar por categoría" })

    expect(screen.getByRole("button", { name: "Copiar página como Markdown" })).toBeTruthy()
    expect(container.querySelector('[data-component-thumbnail="button"]')).toBeTruthy()
    expect(screen.getAllByText("Nuevo").length).toBeGreaterThan(0)
    expect(screen.getByRole("link", { name: "Button" })).toBeTruthy()
    fireEvent.change(category, { target: { value: "IA" } })
    expect(screen.getByRole("link", { name: /AiPromptInput/ })).toBeTruthy()
    expect(screen.queryByRole("link", { name: "Button" })).toBeNull()

    fireEvent.change(search, { target: { value: "sugerencias" } })
    expect(screen.getByRole("link", { name: /AiSuggestions/ })).toBeTruthy()
    expect(screen.queryByRole("link", { name: /AiPromptInput/ })).toBeNull()
    expect(screen.getByText("1 componente")).toBeTruthy()
  })

  it("monta el ejemplo en vivo cuando la tarjeta entra en pantalla", async () => {
    vi.stubGlobal("IntersectionObserver", class {
      constructor(private callback: IntersectionObserverCallback) {}
      observe(target: Element) {
        if (target.getAttribute("data-component-thumbnail") === "button") {
          this.callback([{ target, isIntersecting: true } as IntersectionObserverEntry], this as unknown as IntersectionObserver)
        }
      }
      disconnect() {}
    })

    const { container } = render(<MemoryRouter><ComponentsIndexPage /></MemoryRouter>)
    await waitFor(
      () => expect(container.querySelector('[data-component-thumbnail="button"] [data-slot="button"]')).toBeTruthy(),
      { timeout: 5000 }
    )
  })
})

describe("bloques adaptables", () => {
  it("el índice agrupa los bloques y conserva sus anclas", () => {
    render(<MemoryRouter><BlocksPage /></MemoryRouter>)
    expect(screen.getByRole("button", { name: "Copiar página como Markdown" })).toBeTruthy()
    for (const group of BLOCK_GROUPS) expect(screen.getByRole("heading", { name: group.title, level: 2 })).toBeTruthy()
    expect(document.getElementById("chat-ia")?.querySelector("a")?.getAttribute("href")).toBe("/blocks/ia#chat-ia")
    expect(document.getElementById("hero-con-producto")?.querySelector("a")?.getAttribute("href")).toBe("/blocks/marketing#hero-con-producto")
  })

  it("registra un archivo por bloque, sin títulos repetidos", () => {
    const files = Object.keys(import.meta.glob("../docs-app/src/content/blocks/**/*.tsx")).map((path) => path.split("/content/blocks/")[1])
    expect(BLOCKS.map(blockFile).sort()).toEqual(files.sort())
    expect(new Set(BLOCKS.map((block) => block.title)).size).toBe(BLOCKS.length)
    for (const block of BLOCKS) expect(BLOCK_GROUPS.some((group) => group.slug === block.group), block.slug).toBe(true)
  })

  it("la página de un grupo muestra sus bloques con control de viewport", async () => {
    render(
      <MemoryRouter initialEntries={["/blocks/autenticacion"]}>
        <Routes><Route path="/blocks/:group" element={<React.Suspense><BlockGroupPage /></React.Suspense>} /></Routes>
      </MemoryRouter>
    )
    expect(await screen.findByRole("heading", { name: "Login", level: 2 }, { timeout: 50000 })).toBeTruthy()
    for (const title of ["Login", "Registro", "Verificación con código", "Recuperar contraseña"]) {
      expect(screen.getByRole("group", { name: `Tamaño de vista para ${title}` })).toBeTruthy()
    }
    const group = screen.getByRole("group", { name: "Tamaño de vista para Login" })
    const mobile = within(group).getByRole("button", { name: "Móvil para Login" })
    fireEvent.click(mobile)

    expect(mobile.getAttribute("aria-pressed")).toBe("true")
    expect(document.querySelector('[data-viewport="mobile"]')?.getAttribute("style")).toContain("width: 390px")
  }, 60000)

  it("renderiza los bloques de comercio", async () => {
    render(
      <MemoryRouter initialEntries={["/blocks/comercio"]}>
        <Routes><Route path="/blocks/:group" element={<React.Suspense><BlockGroupPage /></React.Suspense>} /></Routes>
      </MemoryRouter>
    )
    expect(await screen.findByRole("heading", { name: "Carrito con resumen", level: 2 }, { timeout: 50000 })).toBeTruthy()
    expect(screen.getAllByRole("article").length).toBeGreaterThan(0)
    expect(screen.getAllByRole("region", { name: "Resumen del pedido" }).length).toBe(2)
  }, 60000)

  it("lleva los enlaces del antiguo grupo «Pantallas» a su sitio actual", () => {
    const current = new Set(BLOCKS.map((block) => `/blocks/${block.group}#${sectionId(block.title)}`))
    for (const hash of ["#login", "#dashboard", "#ajustes", "#pricing", "#hero", "#chat-ia"]) expect(current, hash).toContain(retiredGroupTarget(hash))
    expect(retiredGroupTarget("")).toBe("/blocks")
    render(
      <MemoryRouter initialEntries={["/blocks/pantallas#pricing"]}>
        <Location />
        <Routes><Route path="/blocks/:group" element={<BlockGroupPage />} /></Routes>
      </MemoryRouter>
    )
    expect(screen.getByTestId("location").textContent).toBe("/blocks/marketing#comparativa-de-planes")
  })
})
