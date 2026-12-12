import { afterEach, describe, expect, it } from "vitest"
import { act, cleanup, render, screen } from "@testing-library/react"
import type { IconComponentProps } from "../src"
import { Icon, IconProvider, useIconNames, ICON_NAMES } from "../src"

afterEach(() => {
  cleanup()
})

describe("Icon extensible", () => {
  const custom = { rocket: ["M4 4h16v16H4z"], logo: { d: ["M1 1h2"], stroke: 2 } }
  const Fake = ({ size, strokeWidth, ...p }: IconComponentProps) => (
    <svg data-testid="fake" width={size} strokeWidth={strokeWidth} {...p} />
  )
  it("mantiene el set base y no pinta nombres desconocidos", () => {
    const { container } = render(<><Icon name="bell" /><Icon name="nope" /></>)
    expect(container.querySelectorAll("svg")).toHaveLength(1)
  })
  it("resuelve íconos del IconProvider y permite sobrescribir", () => {
    const { container } = render(
      <IconProvider icons={{ ...custom, bell: ["M0 0h1"] }}>
        <Icon name="rocket" /><Icon name="logo" /><Icon name="bell" />
      </IconProvider>,
    )
    const svgs = container.querySelectorAll("svg")
    expect(svgs).toHaveLength(3)
    expect(svgs[1].getAttribute("stroke-width")).toBe("2")
    expect(svgs[2].querySelector("path")!.getAttribute("d")).toBe("M0 0h1")
  })
  it("acepta componentes y la prop icon", () => {
    render(<IconProvider icons={{ fake: Fake }}><Icon name="fake" size={30} stroke={2} aria-label="x" /></IconProvider>)
    const el = screen.getByTestId("fake")
    expect(el.getAttribute("width")).toBe("30")
    expect(el.getAttribute("role")).toBe("img")
    cleanup()
    const { container } = render(<Icon icon={["M0 0h1"]} />)
    expect(container.querySelector("svg")).not.toBeNull()
  })
  it("useIconNames suma los registrados", () => {
    let names: string[] = []
    function N() { names = useIconNames(); return null }
    render(<IconProvider icons={custom}><N /></IconProvider>)
    expect(names).toEqual(expect.arrayContaining([...ICON_NAMES, "rocket", "logo"]))
  })
})
