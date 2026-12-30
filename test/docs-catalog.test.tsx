import * as React from "react"
import { afterEach, describe, expect, it, vi } from "vitest"
import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react"
import { MemoryRouter, Route, Routes } from "react-router"
import { BLOCK_GROUPS, BLOCKS } from "../docs-app/src/lib/blocks"
import { BlockGroupPage } from "../docs-app/src/pages/BlockGroupPage"
import { BlocksPage } from "../docs-app/src/pages/BlocksPage"
import { ComponentsIndexPage } from "../docs-app/src/pages/ComponentsIndexPage"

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
    expect(document.getElementById("chat-ia")?.querySelector("a")?.getAttribute("href")).toBe("/blocks/pantallas#chat-ia")
    expect(document.getElementById("hero-con-producto")?.querySelector("a")?.getAttribute("href")).toBe("/blocks/marketing#hero-con-producto")
  })

  it("registra un archivo por bloque, sin títulos repetidos", () => {
    const files = Object.keys(import.meta.glob("../docs-app/src/content/blocks/*.tsx")).map((path) => path.split("/").pop()!.replace(/\.tsx$/, ""))
    expect(BLOCKS.map((block) => block.slug).sort()).toEqual(files.sort())
    expect(new Set(BLOCKS.map((block) => block.title)).size).toBe(BLOCKS.length)
    for (const block of BLOCKS) expect(BLOCK_GROUPS.some((group) => group.slug === block.group), block.slug).toBe(true)
  })

  it("la página de un grupo muestra sus bloques con control de viewport", async () => {
    render(
      <MemoryRouter initialEntries={["/blocks/pantallas"]}>
        <Routes><Route path="/blocks/:group" element={<React.Suspense><BlockGroupPage /></React.Suspense>} /></Routes>
      </MemoryRouter>
    )
    expect(await screen.findByRole("heading", { name: "Login", level: 2 }, { timeout: 50000 })).toBeTruthy()
    for (const title of ["Login", "Dashboard", "Ajustes", "Pricing", "Hero", "Chat IA"]) {
      expect(screen.getByRole("group", { name: `Tamaño de vista para ${title}` })).toBeTruthy()
    }
    const group = screen.getByRole("group", { name: "Tamaño de vista para Login" })
    const mobile = within(group).getByRole("button", { name: "Móvil para Login" })
    fireEvent.click(mobile)

    expect(mobile.getAttribute("aria-pressed")).toBe("true")
    expect(document.querySelector('[data-viewport="mobile"]')?.getAttribute("style")).toContain("width: 390px")
  }, 60000)

  it("renderiza los bloques de marketing, aplicación y comercio", async () => {
    render(
      <MemoryRouter initialEntries={["/blocks/comercio"]}>
        <Routes><Route path="/blocks/:group" element={<React.Suspense><BlockGroupPage /></React.Suspense>} /></Routes>
      </MemoryRouter>
    )
    expect(await screen.findByRole("heading", { name: "Carrito con resumen", level: 2 }, { timeout: 50000 })).toBeTruthy()
    expect(screen.getAllByRole("article").length).toBeGreaterThan(0)
    expect(screen.getByRole("region", { name: "Resumen del pedido" })).toBeTruthy()
  }, 60000)
})
