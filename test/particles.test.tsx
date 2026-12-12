import { afterEach, describe, expect, it } from "vitest"
import { cleanup, render, screen } from "@testing-library/react"
import { Particles, curveShape, implicitShape, pointsShape, type ParticleShape } from "../src"

afterEach(cleanup)

const pairs = async (shape: ParticleShape, count: number) => {
  const flat = Array.from(await shape(count))
  return Array.from({ length: flat.length / 2 }, (_, i) => [flat[i * 2]!, flat[i * 2 + 1]!] as const)
}

describe("formas de partículas", () => {
  it("implicitShape coloca los puntos sobre la ecuación", async () => {
    const points = await pairs(implicitShape((x, y) => x ** 2 + y ** 2 - 4), 500)
    expect(points).toHaveLength(500)
    for (const [x, y] of points) expect(Math.hypot(x, y)).toBeCloseTo(2, 2)
  })

  it("curveShape invierte la y, reparte por longitud y respeta los cortes", async () => {
    // La primera mitad del parámetro recorre 1 unidad; la segunda, 9
    const line = await pairs(curveShape((t) => [t < 0.5 ? t * 2 : 1 + (t - 0.5) * 18, 1], { to: 1 }), 4000)
    expect(line.every(([, y]) => y === -1)).toBe(true)
    expect(line.filter(([x]) => x < 1).length / 4000).toBeCloseTo(0.1, 1)

    const cut = await pairs(curveShape((t) => (t > 0.4 && t < 0.6 ? null : [t, 0]), { to: 1 }), 1000)
    expect(cut.some(([x]) => x > 0.41 && x < 0.59)).toBe(false)
  })

  it("son deterministas y toleran figuras vacías", async () => {
    const shape = curveShape((t) => [Math.cos(t), Math.sin(t)])
    expect(await shape(50)).toEqual(await shape(50))
    expect(await implicitShape(() => 1)(50)).toHaveLength(0)
    expect(await pointsShape([])(50)).toHaveLength(0)
    expect(await pairs(pointsShape([[1, 2], [3, 4]]), 3)).toEqual([[1, 2], [3, 4], [1, 2]])
  })
})

describe("Particles", () => {
  it("es decorativo salvo que tenga aria-label", () => {
    const shape = pointsShape([[0, 0]])
    const { container } = render(<><Particles shape={shape} /><Particles shape={shape} aria-label="Punto" /></>)
    expect(container.querySelector('[data-slot="particles"]')!.getAttribute("aria-hidden")).toBe("true")
    expect(screen.getByRole("img", { name: "Punto" }).getAttribute("aria-hidden")).toBeNull()
  })
})
