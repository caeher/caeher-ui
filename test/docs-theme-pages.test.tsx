import { afterEach, describe, expect, it, vi } from "vitest"
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react"

// Vitest disables CSS transforms; keep a representative raw token for the palette view.
vi.mock("../src/styles/theme.css?raw", () => ({ default: ":root { --background: #141413; }" }))

import { DOC_CONTENT } from "../docs-app/src/content/docs"

let clipboardBefore: PropertyDescriptor | undefined

afterEach(() => {
  cleanup()
  if (clipboardBefore) Object.defineProperty(navigator, "clipboard", clipboardBefore)
  else Reflect.deleteProperty(navigator, "clipboard")
  clipboardBefore = undefined
  vi.restoreAllMocks()
})

describe("páginas de diseño del sistema", () => {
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
