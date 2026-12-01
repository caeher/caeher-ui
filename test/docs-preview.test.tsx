import { afterEach, describe, expect, it, vi } from "vitest"
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react"
import * as React from "react"
import { ComponentPreview } from "../docs-app/src/components/ComponentPreview"
import { PackageManagerCommand } from "../docs-app/src/components/PackageManagerCommand"
import { PACKAGE_MANAGER_STORAGE_KEY } from "../docs-app/src/lib/package-manager"

let clipboardBefore: PropertyDescriptor | undefined

afterEach(() => {
  cleanup()
  if (clipboardBefore) Object.defineProperty(navigator, "clipboard", clipboardBefore)
  else Reflect.deleteProperty(navigator, "clipboard")
  clipboardBefore = undefined
  localStorage.setItem(PACKAGE_MANAGER_STORAGE_KEY, "npm")
})

describe("ComponentPreview", () => {
  it("cambia entre la demo y su código, y anuncia que copió el bloque", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    clipboardBefore = Object.getOwnPropertyDescriptor(navigator, "clipboard")
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    })

    render(
      <ComponentPreview code={'const message = "hola"'}>
        <p>Demo en vivo</p>
      </ComponentPreview>
    )

    expect(screen.getByText("Demo en vivo")).toBeTruthy()
    fireEvent.mouseDown(screen.getByRole("tab", { name: "Código" }), { button: 0, ctrlKey: false })

    const codePanel = screen.getByRole("tabpanel")
    expect(codePanel.textContent).toContain('const message = "hola"')
    fireEvent.click(screen.getByRole("button", { name: "Copiar código" }))

    await waitFor(() => expect(writeText).toHaveBeenCalledWith('const message = "hola"'))
    expect(screen.getByRole("status").textContent).toBe("Copiado al portapapeles")
  })

  it("reinicia el estado de la demo y aplica las opciones de presentación", () => {
    function StatefulDemo() {
      const [count, setCount] = React.useState(0)
      return <button onClick={() => setCount((value) => value + 1)}>Cuenta: {count}</button>
    }

    const { container } = render(
      <ComponentPreview code="demo" minHeight={280} align="start" background="grid">
        <StatefulDemo />
      </ComponentPreview>
    )

    const demoButton = screen.getByRole("button", { name: "Cuenta: 0" })
    fireEvent.click(demoButton)
    expect(screen.getByRole("button", { name: "Cuenta: 1" })).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Reiniciar demo" }))
    expect(screen.getByRole("button", { name: "Cuenta: 0" })).toBeTruthy()

    const preview = container.querySelector(".preview-grid") as HTMLElement
    expect(preview.style.minHeight).toBe("280px")
    expect(preview.className).toContain("justify-start")
  })
})

describe("PackageManagerCommand", () => {
  it("comparte y persiste la preferencia de gestor", async () => {
    localStorage.setItem(PACKAGE_MANAGER_STORAGE_KEY, "npm")
    const { container, unmount } = render(<PackageManagerCommand command="npm i @caeher/ui" />)

    fireEvent.mouseDown(screen.getByRole("tab", { name: "pnpm" }), { button: 0, ctrlKey: false })
    await waitFor(() => expect(container.querySelector("pre")?.textContent).toContain("pnpm add @caeher/ui"))
    expect(localStorage.getItem(PACKAGE_MANAGER_STORAGE_KEY)).toBe("pnpm")

    unmount()
    const next = render(<PackageManagerCommand command="npm i react" />)
    expect(next.container.querySelector("pre")?.textContent).toContain("pnpm add react")
  })
})
