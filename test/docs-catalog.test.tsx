import { afterEach, describe, expect, it, vi } from "vitest"
import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react"
import { MemoryRouter } from "react-router"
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
    fireEvent.change(category, { target: { value: "IA" } })
    expect(screen.getByRole("link", { name: /AiPromptInput/ })).toBeTruthy()
    expect(screen.queryByRole("link", { name: /^Button / })).toBeNull()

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
  it("muestra las seis composiciones completas con control de viewport", () => {
    render(<MemoryRouter><BlocksPage /></MemoryRouter>)

    expect(screen.getByRole("button", { name: "Copiar página como Markdown" })).toBeTruthy()
    for (const title of ["Login", "Dashboard", "Ajustes", "Pricing", "Hero", "Chat IA"]) {
      expect(screen.getByRole("heading", { name: title, level: 2 })).toBeTruthy()
      expect(screen.getByRole("group", { name: `Tamaño de vista para ${title}` })).toBeTruthy()
    }

    const group = screen.getByRole("group", { name: "Tamaño de vista para Login" })
    const mobile = within(group).getByRole("button", { name: "Móvil para Login" })
    fireEvent.click(mobile)

    expect(mobile.getAttribute("aria-pressed")).toBe("true")
    expect(document.querySelector('[data-viewport="mobile"]')?.getAttribute("style")).toContain("width: 390px")
  })
})
