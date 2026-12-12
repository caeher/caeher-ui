import * as React from "react"
import { afterEach, describe, expect, it, vi } from "vitest"
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react"
import { BorderBeam, confetti, FileUpload, GooeyMenu, Meteors, Ripple, Terminal, TerminalCommand, TerminalOutput, Tip } from "../src"
import { RichTextEditor } from "../src/components/plugins/rich-text-editor"
import { QuillEditor } from "../src/components/plugins/quill-editor"

afterEach(() => {
  cleanup()
  vi.useRealTimers()
  vi.restoreAllMocks()
})

const png = (name: string, size = 10) => new File(["x".repeat(size)], name, { type: "image/png" })

describe("efectos decorativos", () => {
  it("no los leen los lectores de pantalla", () => {
    const { container } = render(<><BorderBeam /><Meteors count={3} /></>)
    for (const el of container.children) expect(el.getAttribute("aria-hidden")).toBe("true")
    expect(container.querySelector('[data-slot="meteors"]')!.children).toHaveLength(3)
  })

  it("Ripple responde al puntero y al teclado, y limpia al terminar", () => {
    const { container } = render(<button type="button">Guardar<Ripple /></button>)
    const button = screen.getByRole("button")
    const waves = () => container.querySelectorAll('[data-slot="ripple-wave"]')
    fireEvent.pointerDown(button, { button: 0 })
    fireEvent.click(button, { detail: 1 })
    expect(waves()).toHaveLength(1)
    fireEvent.click(button, { detail: 0 })
    expect(waves()).toHaveLength(2)
    // Sin soporte de animaciones en jsdom, React escucha el evento con prefijo
    waves().forEach((wave) => ["animationend", "webkitAnimationEnd"].forEach((type) => fireEvent(wave, new Event(type, { bubbles: true }))))
    expect(waves()).toHaveLength(0)
  })

  it("confetti termina sin lienzo disponible", async () => {
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null)
    await confetti()
    expect(document.querySelector('[data-slot="confetti"]')).toBeNull()
  })
})

describe("GooeyMenu", () => {
  it("abre, ejecuta la acción y cierra con Escape devolviendo el foco", () => {
    const onSelect = vi.fn()
    const { container } = render(<GooeyMenu label="Crear" items={[{ label: "Subir", icon: <i />, onSelect }]} />)
    const trigger = screen.getByRole("button", { name: "Crear" })
    const list = container.querySelector("ul")!
    expect(list.hasAttribute("inert")).toBe(true)
    fireEvent.click(trigger)
    expect(trigger.getAttribute("aria-expanded")).toBe("true")
    expect(list.hasAttribute("inert")).toBe(false)
    fireEvent.click(container.querySelector('[aria-label="Subir"]')!)
    expect(onSelect).toHaveBeenCalledOnce()
    expect(trigger.getAttribute("aria-expanded")).toBe("false")
    fireEvent.click(trigger)
    fireEvent.keyDown(list, { key: "Escape" })
    expect(trigger.getAttribute("aria-expanded")).toBe("false")
    expect(document.activeElement).toBe(trigger)
  })
})

describe("Terminal", () => {
  it("reproduce las líneas en orden al verse", () => {
    vi.useFakeTimers()
    let show = () => {}
    vi.stubGlobal("IntersectionObserver", class {
      constructor(callback: (entries: { isIntersecting: boolean }[]) => void) { show = () => callback([{ isIntersecting: true }]) }
      observe() {}
      disconnect() {}
    })
    const { container } = render(<Terminal><TerminalCommand speed={10}>npm i</TerminalCommand><TerminalOutput>Listo</TerminalOutput></Terminal>)
    vi.unstubAllGlobals()
    const states = () => [...container.querySelectorAll("[data-state]")].map((el) => el.getAttribute("data-state"))
    expect(states()).toEqual(["pending", "pending"])
    expect(container.textContent).toContain("npm i")
    act(() => show())
    expect(states()).toEqual(["active", "pending"])
    act(() => void vi.advanceTimersByTime(400))
    expect(states()).toEqual(["done", "active"])
    act(() => void vi.advanceTimersByTime(400))
    expect(states()).toEqual(["done", "done"])
  })
})

describe("Tip", () => {
  it("muestra el contenido al enfocar y no necesita proveedor", async () => {
    render(<Tip content="Ayuda"><button type="button">Acción</button></Tip>)
    fireEvent.focus(screen.getByRole("button"))
    expect((await screen.findByRole("tooltip")).textContent).toBe("Ayuda")
  })
})

describe("FileUpload", () => {
  const input = () => screen.getByLabelText("Subir archivos")

  it("valida tipo, tamaño y cantidad", () => {
    const onFilesChange = vi.fn()
    render(<FileUpload accept="image/*" maxSize={20} maxFiles={2} onFilesChange={onFilesChange} />)
    fireEvent.change(input(), { target: { files: [new File(["x"], "a.txt", { type: "text/plain" }), png("grande.png", 50), png("1.png"), png("2.png"), png("3.png")] } })
    expect(onFilesChange.mock.lastCall![0].map((f: File) => f.name)).toEqual(["1.png", "2.png"])
    const alert = screen.getByRole("alert").textContent
    expect(alert).toContain("a.txt: tipo de archivo no admitido.")
    expect(alert).toContain("grande.png: supera 20 B.")
    expect(alert).toContain("Solo se admiten 2 archivos.")
  })

  it("muestra el progreso, permite reintentar y cancela al quitar", async () => {
    const signals: AbortSignal[] = []
    const upload = vi.fn()
      .mockRejectedValueOnce(new Error("Sin conexión"))
      .mockImplementation((_file, { signal, onProgress }) => {
        signals.push(signal)
        onProgress(40)
        return new Promise(() => {})
      })
    render(<FileUpload upload={upload} />)
    fireEvent.change(input(), { target: { files: [png("a.png")] } })
    expect(await screen.findByText("Sin conexión")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Reintentar a.png" }))
    expect(await screen.findByRole("progressbar", { name: "Subiendo a.png" })).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Quitar a.png" }))
    expect(signals[0]!.aborted).toBe(true)
    expect(screen.queryByText("a.png")).toBeNull()
  })
})

describe("editores", () => {
  it("RichTextEditor carga, actualiza desde fuera y rellena el formulario", async () => {
    function Demo() {
      const [value, setValue] = React.useState("<p>uno</p>")
      return <><RichTextEditor label="Nota" name="nota" value={value} onChange={setValue} /><button type="button" onClick={() => setValue("<p>dos</p>")}>cambiar</button></>
    }
    const { container } = render(<Demo />)
    const box = await screen.findByRole("textbox", { name: "Nota" })
    expect(box.textContent).toBe("uno")
    fireEvent.click(screen.getByText("cambiar"))
    await waitFor(() => expect(box.textContent).toBe("dos"))
    expect(container.querySelector<HTMLInputElement>('input[name="nota"]')!.value).toBe("<p>dos</p>")
    expect(screen.getByRole("button", { name: "Negrita" }).getAttribute("aria-pressed")).toBe("false")
  })

  it("QuillEditor carga el HTML, avisa de los cambios y limpia al desmontar", async () => {
    const onChange = vi.fn()
    let insert = () => {}
    const { container, unmount } = render(
      <QuillEditor label="Nota" defaultValue="<p>uno</p>" onChange={onChange} onReady={(quill) => { insert = () => void quill.insertText(0, "más ", "user") }} />
    )
    const box = await screen.findByRole("textbox", { name: "Nota" }, { timeout: 5000 })
    expect(box.textContent).toBe("uno")
    expect(container.querySelector('button[aria-label="Negrita"]')).toBeTruthy()
    act(() => insert())
    expect(onChange).toHaveBeenLastCalledWith("<p>más uno</p>")
    unmount()
    expect(container.innerHTML).toBe("")
  })
})
