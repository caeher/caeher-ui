import { afterEach, describe, expect, it, vi } from "vitest"
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react"
import { PageHeader } from "../docs-app/src/components/PageHeader"
import { htmlToMarkdown } from "../docs-app/src/lib/html-to-markdown"

let clipboardBefore: PropertyDescriptor | undefined

afterEach(() => {
  cleanup()
  if (clipboardBefore) Object.defineProperty(navigator, "clipboard", clipboardBefore)
  else Reflect.deleteProperty(navigator, "clipboard")
  clipboardBefore = undefined
  vi.restoreAllMocks()
})

describe("copiar página como Markdown", () => {
  it("convierte títulos, listas, tablas y bloques de código y omite controles", () => {
    const root = document.createElement("div")
    root.innerHTML = `
      <h2>Uso</h2>
      <p>Combina <code>Button</code> con tus formularios.</p>
      <p><span>React 19</span><span>Tailwind v4</span></p>
      <ol><li>Instala</li><li>Importa</li></ol>
      <table><tr><th>Prop</th><th>Tipo</th></tr><tr><td>disabled</td><td>boolean</td></tr></table>
      <div data-copy-page-code="const answer = 42">Vista previa</div>
      <button>Copiar código</button><div data-copy-page-ignore>Filtro</div>
    `

    const markdown = htmlToMarkdown(root)

    expect(markdown).toContain("## Uso")
    expect(markdown).toContain("Combina `Button` con tus formularios.")
    expect(markdown).toContain("React 19 Tailwind v4")
    expect(markdown).toContain("1. Instala\n2. Importa")
    expect(markdown).toContain("| Prop | Tipo |\n| --- | --- |\n| disabled | boolean |")
    expect(markdown).toContain("```tsx\nconst answer = 42\n```")
    expect(markdown).not.toContain("Copiar código")
    expect(markdown).not.toContain("Filtro")
  })

  it("copia el contenido de la página y confirma el resultado de forma accesible", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    clipboardBefore = Object.getOwnPropertyDescriptor(navigator, "clipboard")
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText } })

    render(
      <main id="contenido">
        <article>
          <PageHeader eyebrow="Guía" title="Instalación" description="Configura el paquete." />
          <section>
            <h2>Uso rápido</h2>
            <p>Importa <code>@caeher/ui</code>.</p>
            <div data-copy-page-code={'import { Button } from "@caeher/ui"'}>Vista previa</div>
          </section>
          <footer>Editar esta página en GitHub</footer>
        </article>
      </main>
    )

    fireEvent.click(screen.getByRole("button", { name: "Copiar página como Markdown" }))

    await waitFor(() => expect(writeText).toHaveBeenCalledOnce())
    expect(writeText.mock.calls[0][0]).toContain("# Instalación")
    expect(writeText.mock.calls[0][0]).toContain("Configura el paquete.")
    expect(writeText.mock.calls[0][0]).toContain("## Uso rápido")
    expect(writeText.mock.calls[0][0]).toContain('```tsx\nimport { Button } from "@caeher/ui"\n```')
    expect(writeText.mock.calls[0][0]).not.toContain("Editar esta página en GitHub")
    expect((await screen.findByRole("status")).textContent).toContain("Página copiada al portapapeles como Markdown")
    expect(screen.getByRole("button", { name: "Copiado" })).toBeTruthy()
  })
})
