import { afterEach, describe, expect, it, vi } from "vitest"
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react"
import { MemoryRouter } from "react-router"

// Vitest disables CSS transforms; keep a representative raw token for the palette view.
vi.mock("../src/styles/theme.css?raw", () => ({ default: ":root { --background: #141413; }" }))

import { DOC_CONTENT } from "../docs-app/src/content/docs"
import { searchCommandItems } from "../docs-app/src/lib/command-search"
import { DOC_PAGES, NAV_GROUPS } from "../docs-app/src/lib/registry"

let clipboardBefore: PropertyDescriptor | undefined

afterEach(() => {
  cleanup()
  if (clipboardBefore) Object.defineProperty(navigator, "clipboard", clipboardBefore)
  else Reflect.deleteProperty(navigator, "clipboard")
  clipboardBefore = undefined
  vi.restoreAllMocks()
})

describe("páginas de diseño del sistema", () => {
  it("explica qué es Caeher UI, sus principios y cuándo usarla", () => {
    const Introduction = DOC_CONTENT.introduction
    render(
      <MemoryRouter>
        <Introduction />
      </MemoryRouter>
    )

    expect(screen.getByText("@caeher/ui")).toBeTruthy()
    expect(screen.getByText(/librería de componentes React/)).toBeTruthy()
    expect(screen.getByRole("heading", { name: "Principios" })).toBeTruthy()
    expect(screen.getByText(/patrones componibles de shadcn\/ui/)).toBeTruthy()
    expect(screen.getByText(/Cuándo usarla/)).toBeTruthy()
    expect(screen.getByText(/Tailwind CSS v4/)).toBeTruthy()
  })

  it("documenta requisitos, estilos y guías de instalación para Vite y Next.js", () => {
    const Installation = DOC_CONTENT.installation
    const { container } = render(<Installation />)
    const code = [...container.querySelectorAll("pre")].map((block) => block.textContent).join("\n")

    expect(screen.getByRole("heading", { name: "Requisitos" })).toBeTruthy()
    expect(screen.getByText(/React 19 y react-dom 19/)).toBeTruthy()
    expect(screen.getByRole("heading", { name: "Guía para Vite" })).toBeTruthy()
    expect(screen.getByRole("heading", { name: "Guía para Next.js" })).toBeTruthy()
    expect(code).toContain("npm i @caeher/ui")
    expect(code).toContain("@caeher/ui/styles.css")
    expect(code).toContain("@caeher/ui/theme.css")
  })

  it("publica la guía de formularios en navegación y búsqueda", () => {
    const page = DOC_PAGES.find((item) => item.slug === "forms")
    const navItem = NAV_GROUPS.flatMap((group) => group.items).find((item) => item.path === "/docs/forms")
    const formSearchResult = searchCommandItems("formularios").find((item) => item.path === "/docs/forms")
    const viteHeading = searchCommandItems("vite").find((item) => item.path === "/docs/installation#guia-para-vite")

    expect(page?.title).toBe("Formularios")
    expect(navItem?.title).toBe("Formularios")
    expect(formSearchResult?.kind).toBe("page")
    expect(viteHeading?.kind).toBe("heading")
  })

  it("migra la guía de campos con comportamiento, API y controles personalizados", () => {
    const Forms = DOC_CONTENT.forms
    const { container } = render(
      <MemoryRouter>
        <Forms />
      </MemoryRouter>
    )
    const code = [...container.querySelectorAll("pre")].map((block) => block.textContent).join("\n")

    expect(screen.getByRole("heading", { name: "Campos listos para usar" })).toBeTruthy()
    expect(screen.getByText(/aria-invalid/)).toBeTruthy()
    expect(screen.getByText(/cadenas vacías o en blanco/)).toBeTruthy()
    expect(code).toContain("TextField")
    expect(code).toContain("FieldFrame")
    expect(code).toContain("useFieldControl")
  })

  it("renderiza el CHANGELOG.md en la página Changelog", () => {
    const Changelog = DOC_CONTENT.changelog
    render(<Changelog />)

    expect(screen.getByRole("heading", { name: "0.2.0 (2026-11-30)" })).toBeTruthy()
    expect(screen.getAllByText("Features").length).toBeGreaterThan(0)
    expect(screen.getByText(/add conversational ui components/)).toBeTruthy()
  })

  it("muestra muestras de color y copia la referencia CSS o el valor", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    clipboardBefore = Object.getOwnPropertyDescriptor(navigator, "clipboard")
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText } })

    const Colors = DOC_CONTENT.colors
    render(<Colors />)

    expect(screen.getByRole("img", { name: "Muestra de color --background" })).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Copiar variable --background" }))
    await waitFor(() => expect(writeText).toHaveBeenCalledWith("var(--background)"))
    fireEvent.click(screen.getByRole("button", { name: "Copiar valor #141413" }))
    await waitFor(() => expect(writeText).toHaveBeenCalledWith("#141413"))
  })

  it("renderiza la escala de caeher/typography", () => {
    const Typography = DOC_CONTENT.typography
    render(<Typography />)

    expect(screen.getByRole("heading", { name: "Construyo herramientas", level: 1 })).toBeTruthy()
    expect(screen.getByRole("heading", { name: "De lo que pienso a lo que construyo", level: 2 })).toBeTruthy()
    expect(screen.getByText("H1 · 44–76 px / 1.08 · fluido")).toBeTruthy()
    expect(screen.getByText("Familias tipográficas")).toBeTruthy()
  })
})
