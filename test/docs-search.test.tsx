import * as React from "react"
import { afterEach, describe, expect, it, vi } from "vitest"
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react"
import { MemoryRouter, useLocation } from "react-router"
import { TooltipProvider } from "../src"
import { SearchDialog, useSearchShortcut } from "../docs-app/src/components/SearchDialog"
import { SiteHeader } from "../docs-app/src/components/SiteHeader"
import { searchCommandItems } from "../docs-app/src/lib/command-search"
import { SITE_LINKS } from "../docs-app/src/lib/site-links"
import { THEME_STORAGE_KEY } from "../docs-app/src/lib/theme"

let clipboardBefore: PropertyDescriptor | undefined

afterEach(() => {
  cleanup()
  document.documentElement.classList.remove("light", "dark")
  delete document.documentElement.dataset.theme
  localStorage.removeItem(THEME_STORAGE_KEY)
  if (clipboardBefore) Object.defineProperty(navigator, "clipboard", clipboardBefore)
  else Reflect.deleteProperty(navigator, "clipboard")
  clipboardBefore = undefined
  vi.restoreAllMocks()
})

function SearchHarness({ initiallyOpen = false }: { initiallyOpen?: boolean }) {
  const [open, setOpen] = React.useState(initiallyOpen)
  const location = useLocation()
  useSearchShortcut(setOpen)
  return (
    <>
      <output data-testid="location">{`${location.pathname}${location.hash}`}</output>
      <SearchDialog open={open} onOpenChange={setOpen} />
    </>
  )
}

function renderSearch(initiallyOpen = false) {
  return render(
    <MemoryRouter initialEntries={["/"]}>
      <SearchHarness initiallyOpen={initiallyOpen} />
    </MemoryRouter>
  )
}

describe("búsqueda de la documentación", () => {
  it("indexa páginas y headings de secciones con sus anclas", () => {
    expect(searchCommandItems("variantes")).toContainEqual(
      expect.objectContaining({
        id: "heading:/components/button#ejemplo-variantes",
        path: "/components/button#ejemplo-variantes",
        group: "Componentes",
        pageTitle: "Button",
      })
    )
    expect(searchCommandItems("features")).toContainEqual(
      expect.objectContaining({ path: "/docs/changelog#features", group: "Primeros pasos" })
    )
    expect(searchCommandItems("bloques")).toContainEqual(
      expect.objectContaining({ path: "/blocks", group: "Bloques" })
    )
    expect(searchCommandItems("chat ia")).toContainEqual(
      expect.objectContaining({ path: "/blocks/pantallas#chat-ia", pageTitle: "Pantallas", group: "Bloques" })
    )
    expect(searchCommandItems("pricing")).toContainEqual(
      expect.objectContaining({ path: "/blocks/pantallas#pricing", title: "Pricing" })
    )
    expect(searchCommandItems("carrito")).toContainEqual(
      expect.objectContaining({ path: "/blocks/comercio#carrito-con-resumen", pageTitle: "Comercio", group: "Bloques" })
    )
    expect(searchCommandItems("marketing")).toContainEqual(
      expect.objectContaining({ path: "/blocks/marketing", kind: "page", group: "Bloques" })
    )
    expect(searchCommandItems("colores")).toContainEqual(
      expect.objectContaining({ path: "/docs/colors", title: "Colores" })
    )
    expect(searchCommandItems("tipografía")).toContainEqual(
      expect.objectContaining({ path: "/docs/typography", title: "Tipografía" })
    )
  })

  it("abre con / y Ctrl+K, y no intercepta / dentro del campo de búsqueda", async () => {
    renderSearch()
    fireEvent.keyDown(document.body, { key: "/" })
    expect(await screen.findByRole("dialog", { name: "Buscar en la documentación" })).toBeTruthy()

    const input = screen.getByRole("combobox", { name: "Buscar en la documentación" })
    fireEvent.keyDown(input, { key: "/" })
    expect(screen.getByRole("dialog", { name: "Buscar en la documentación" })).toBeTruthy()

    fireEvent.keyDown(document.body, { key: "k", ctrlKey: true })
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull())
    fireEvent.keyDown(document.body, { key: "k", metaKey: true })
    expect(await screen.findByRole("dialog", { name: "Buscar en la documentación" })).toBeTruthy()
  })

  it("expone roles accesibles y navega a la sección seleccionada con teclado", async () => {
    renderSearch(true)
    const dialog = screen.getByRole("dialog", { name: "Buscar en la documentación" })
    const labelledBy = dialog.getAttribute("aria-labelledby")
    const describedBy = dialog.getAttribute("aria-describedby")
    expect(labelledBy && dialog.contains(document.getElementById(labelledBy))).toBe(true)
    expect(describedBy && dialog.contains(document.getElementById(describedBy))).toBe(true)
    expect(screen.getByRole("listbox")).toBeTruthy()
    expect(screen.getByRole("combobox", { name: "Buscar en la documentación" })).toBeTruthy()
    await screen.findByRole("group", { name: "Primeros pasos" })
    expect(screen.getByRole("group", { name: "Componentes" })).toBeTruthy()
    expect(screen.getByRole("group", { name: "Bloques" })).toBeTruthy()
    expect(screen.getByRole("group", { name: "Acciones rápidas" })).toBeTruthy()

    const input = screen.getByRole("combobox", { name: "Buscar en la documentación" })
    fireEvent.change(input, { target: { value: "paleta de comandos" } })
    const option = await screen.findByRole("option", { name: /Paleta de comandos.*En Command/i })
    fireEvent.keyDown(input, { key: "ArrowDown" })
    fireEvent.keyDown(input, { key: "Enter" })

    await waitFor(() => expect(screen.getByTestId("location").textContent).toBe("/components/command#ejemplo-paleta-de-comandos"))
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull())
    expect(option).toBeTruthy()
  })

  it("incluye las acciones rápidas de tema, instalación y GitHub", async () => {
    document.documentElement.classList.add("dark")
    const writeText = vi.fn().mockResolvedValue(undefined)
    clipboardBefore = Object.getOwnPropertyDescriptor(navigator, "clipboard")
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText } })
    const open = vi.spyOn(window, "open").mockImplementation(() => null)

    renderSearch(true)
    await screen.findByRole("group", { name: "Componentes" })
    fireEvent.click(screen.getByRole("option", { name: /Cambiar a tema claro/ }))
    expect((await screen.findByRole("status")).textContent).toContain("Tema claro activado")
    await waitFor(() => expect(document.documentElement.classList.contains("light")).toBe(true))

    fireEvent.click(screen.getByRole("option", { name: "Copiar comando de instalación" }))
    await waitFor(() => expect(writeText).toHaveBeenCalledWith("npm i @caeher/ui"))
    expect(screen.getByRole("status").textContent).toContain("Comando de instalación copiado al portapapeles")

    fireEvent.click(screen.getByRole("option", { name: "Abrir GitHub" }))
    expect(open).toHaveBeenCalledWith(SITE_LINKS.repo, "_blank", "noopener,noreferrer")
  })

  it("muestra el atajo del buscador con el componente Kbd del header", () => {
    const { container } = render(
      <MemoryRouter>
        <TooltipProvider>
          <SiteHeader onOpenMenu={vi.fn()} onOpenSearch={vi.fn()} />
        </TooltipProvider>
      </MemoryRouter>
    )
    const searchButtons = screen.getAllByRole("button", { name: "Buscar en la documentación" })
    expect(searchButtons.every((button) => button.getAttribute("aria-keyshortcuts") === "Meta+K Control+K /")).toBe(true)
    expect(container.querySelector('[data-slot="kbd-group"] kbd')).toBeTruthy()
    expect(container.querySelector('[data-slot="kbd-group"]')?.textContent).toMatch(/K/)
  })
})
