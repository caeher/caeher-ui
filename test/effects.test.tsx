import { afterEach, describe, expect, it, vi } from "vitest"
import { cleanup, render } from "@testing-library/react"
import { Card, NoiseOverlay, WaveBackground } from "../src"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

describe("NoiseOverlay", () => {
  it("es decorativo, no bloquea el puntero y pasa sus ajustes como variables", () => {
    const { container } = render(<Card className="fx-surface"><NoiseOverlay opacity={0} size={120} layer="under" animated /></Card>)
    const el = container.querySelector<HTMLElement>('[data-slot="noise-overlay"]')!
    expect(el.getAttribute("aria-hidden")).toBe("true")
    expect(el.className).toContain("pointer-events-none")
    expect(el.className).toContain("-z-[1]")
    expect(el.className).toContain("fx-noise-animated")
    expect(el.style.getPropertyValue("--noise-opacity")).toBe("0")
    expect(el.style.getPropertyValue("--noise-size")).toBe("120px")
  })

  it("fixed cubre la ventana", () => {
    const { container } = render(<NoiseOverlay fixed />)
    expect(container.firstElementChild!.classList.contains("fixed")).toBe(true)
    expect(container.firstElementChild!.classList.contains("absolute")).toBe(false)
  })
})

describe("WaveBackground", () => {
  it("sin WebGL conserva el degradado CSS", () => {
    vi.stubGlobal("IntersectionObserver", class {
      constructor(private callback: IntersectionObserverCallback) {}
      observe() { this.callback([{ isIntersecting: true } as IntersectionObserverEntry], this as unknown as IntersectionObserver) }
      disconnect() {}
    })
    const getContext = vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null)
    const { container } = render(<WaveBackground colors="aurora" />)
    const el = container.querySelector('[data-slot="wave-background"]')!
    expect(getContext).toHaveBeenCalled()
    expect(el.getAttribute("data-renderer")).toBe("css")
    expect(el.getAttribute("aria-hidden")).toBe("true")
    expect(el.children).toHaveLength(1)
    expect(el.querySelector("canvas")).toBeNull()
  })

  it("no crea contexto WebGL fuera de pantalla", () => {
    const getContext = vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null)
    render(<WaveBackground />)
    expect(getContext).not.toHaveBeenCalled()
  })
})
