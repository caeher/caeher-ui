import { afterEach, describe, expect, it, vi } from "vitest"
import { cleanup, render, screen } from "@testing-library/react"
import { AiMessage, AiResponse } from "../src"
import { completeMarkdown } from "../src/lib/complete-markdown"

afterEach(() => {
  cleanup()
  vi.useRealTimers()
})

describe("AiResponse", () => {
  it("convierte Markdown en elementos", () => {
    const { container } = render(
      <AiResponse>{"# Título\n\nUn **dato** &amp; `x<y`\n\n- [x] hecho\n- dos\n  1. tres\n\n|a|b|\n|-|-:|\n|1|2|\n\n```ts\nconst a = 1\n```"}</AiResponse>
    )
    expect(screen.getByRole("heading", { level: 3, name: "Título" })).toBeTruthy()
    expect(container.querySelector("strong")!.textContent).toBe("dato")
    expect(container.querySelector("p")!.textContent).toBe("Un dato & x<y")
    expect((screen.getByRole("checkbox", { name: "hecho" }) as HTMLInputElement).checked).toBe(true)
    expect(container.querySelector("ul ol li")!.textContent).toBe("tres")
    expect(screen.getByRole("columnheader", { name: "b" }).style.textAlign).toBe("right")
    expect(container.querySelector('[data-slot="ai-code-block"] code')!.textContent).toBe("const a = 1")
  })

  it("no interpreta HTML ni enlaces peligrosos, y no carga imágenes por defecto", () => {
    const source = '<img src=x onerror=alert(1)>\n\n[a](javascript:alert(1)) [b](data:text/html,x) [c](/ruta) ![d](https://x.com/p.png?q=secreto)'
    const { container, rerender } = render(<AiResponse>{source}</AiResponse>)
    expect(container.querySelector("img")).toBeNull()
    expect(container.textContent).toContain("onerror")
    expect(screen.getAllByRole("link").map((a) => a.textContent)).toEqual(["c", "d"])
    rerender(<AiResponse allowImages>{source}</AiResponse>)
    expect(container.querySelectorAll("img")).toHaveLength(1)
  })

  it("enlaza las citas que tienen fuente", () => {
    render(<AiResponse sources={[{ title: "Caeher", url: "https://caeher.dev" }]}>{"Dato [1] y otro [7]"}</AiResponse>)
    expect(screen.getByRole("link", { name: "Fuente 1: Caeher" }).getAttribute("href")).toBe("https://caeher.dev")
    expect(screen.getByText(/y otro \[7\]/)).toBeTruthy()
  })

  it("hereda el streaming de AiMessage", () => {
    const { container } = render(<AiMessage streaming><AiResponse>{"hola **mun"}</AiResponse></AiMessage>)
    expect(container.querySelector("strong")!.textContent).toBe("mun")
    expect(container.querySelector('[data-slot="ai-message"]')!.getAttribute("aria-busy")).toBe("true")
  })

  it("renderCode sustituye solo lo que devuelve", () => {
    const { container } = render(
      <AiResponse renderCode={(code, lang) => (lang === "x" ? <b>{code}</b> : undefined)}>{"```x\nuno\n```\n\n```ts\ndos\n```"}</AiResponse>
    )
    expect(container.querySelector("b")!.textContent).toBe("uno")
    expect(container.querySelectorAll('[data-slot="ai-code-block"]')).toHaveLength(1)
  })
})

describe("completeMarkdown", () => {
  it.each([
    ["hola **mun", "hola **mun**"],
    ["hola **", "hola "],
    ["hola **mun*", "hola **mun**"],
    ["usa `npm", "usa `npm`"],
    ["ver [guía](https://ue", "ver guía"],
    ["ver [guí", "ver guí"],
    ["dato [1", "dato "],
    ["- [", "- "],
    ["**a** y `**`", "**a** y `**`"],
    ["```ts\nconst a = `**", "```ts\nconst a = `**"],
    ["uno **\n\ndos", "uno **\n\ndos"],
  ])("%j → %j", (input, output) => expect(completeMarkdown(input)).toBe(output))
})
