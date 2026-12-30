import * as React from "react"
import { afterEach, describe, expect, it } from "vitest"
import axe from "axe-core"
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react"
import { TooltipProvider } from "../src"
import { blockFile, BLOCKS } from "../docs-app/src/lib/blocks"

const modules = import.meta.glob<{ default: React.ComponentType }>("../docs-app/src/content/blocks/*/*.tsx")
const sources = import.meta.glob<string>("../docs-app/src/content/blocks/*/*.tsx", { query: "?raw", import: "default", eager: true })
const pathOf = (file: string) => `../docs-app/src/content/blocks/${file}`

async function renderBlock(file: string) {
  const { default: Block } = await modules[pathOf(file)]()
  return render(<TooltipProvider><Block /></TooltipProvider>)
}

afterEach(cleanup)

describe("bloques", () => {
  it.each(BLOCKS.map(blockFile))("%s se monta y pasa axe WCAG A/AA", async (file) => {
    const { container } = await renderBlock(file)
    expect(container.firstElementChild).toBeTruthy()
    const { violations } = await axe.run(container, {
      runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] },
      rules: { "color-contrast": { enabled: false } },
    })
    expect(violations.map((item) => [item.id, item.nodes.map((node) => node.html)])).toEqual([])
  }, 30000)

  // Un bloque copiado debe adaptarse solo, sin el `@container` de la vista previa.
  it.each(BLOCKS.map(blockFile))("%s trae su propio contenedor de consulta", (file) => {
    const source = sources[pathOf(file)]
    const classes = [...source.matchAll(/"([^"\n]*)"/g)].map((match) => match[1])
    const usesQueries = classes.some((value) => /(^|\s)@(xs|sm|md|lg|\d?xl):/.test(value))
    if (usesQueries) expect(source).toMatch(/@container|<MarketingSection|<HeroSection/)
    // `@container` no se consulta a sí mismo: sus variantes van en un hijo.
    for (const value of classes) expect(/(^|\s)@container(\s|$)/.test(value) && /(^|\s)@(xs|sm|md|lg|\d?xl):/.test(value), value).toBe(false)
    // Los puntos de corte de ventana fallarían en columnas estrechas.
    for (const value of classes) expect(/(^|\s)(sm|md|lg|xl|2xl):(?!grid-cols-2)/.test(value), value).toBe(false)
  })
})

describe("bloques interactivos", () => {
  it("Registro valida la contraseña antes de crear la cuenta", async () => {
    const { container } = await renderBlock("autenticacion/signup.tsx")
    const password = screen.getByLabelText(/^Contraseña/)
    fireEvent.change(password, { target: { value: "corta" } })
    fireEvent.submit(container.querySelector("form")!)
    expect(screen.getByRole("alert").textContent).toContain("no cumple")
    fireEvent.change(password, { target: { value: "Segura2027" } })
    fireEvent.submit(container.querySelector("form")!)
    expect(screen.queryByRole("alert")).toBeNull()
    expect(screen.getAllByText("(cumplido)").length).toBe(3)
  })

  it("Pago del pedido suma el envío exprés al total", async () => {
    await renderBlock("comercio/checkout.tsx")
    const pay = () => screen.getByRole("button", { name: /^Pagar/ }).textContent
    expect(pay()).toContain("131,00")
    fireEvent.click(screen.getByRole("radio", { name: "Exprés" }))
    expect(pay()).toContain("143,00")
  })

  it("Asistente de alta avanza hasta el resumen y termina", async () => {
    const { container } = await renderBlock("aplicacion/onboarding.tsx")
    const next = () => fireEvent.submit(container.querySelector("form")!)
    fireEvent.change(screen.getByLabelText(/Nombre del espacio/), { target: { value: "Norte" } })
    next()
    expect(screen.getByRole("heading", { name: "Tu equipo" })).toBeTruthy()
    next()
    expect(screen.getByText("Ninguna por ahora")).toBeTruthy()
    next()
    expect(screen.getByRole("heading", { name: "Norte está listo" })).toBeTruthy()
  })

  it("Centro de avisos marca como leído y vacía el filtro", async () => {
    await renderBlock("aplicacion/notifications.tsx")
    expect(screen.getByText("2 sin leer")).toBeTruthy()
    fireEvent.click(screen.getByRole("radio", { name: "Sin leer" }))
    expect(within(screen.getByRole("list")).getAllByRole("listitem").length).toBe(2)
    fireEvent.click(screen.getByRole("button", { name: "Marcar todo" }))
    expect(screen.getByText("Nada pendiente")).toBeTruthy()
  })

  it("Tablero de tareas mueve una tarjeta de columna", async () => {
    await renderBlock("paneles/kanban.tsx")
    const trigger = screen.getByRole("button", { name: "Mover WEB-41" })
    trigger.focus()
    fireEvent.keyDown(trigger, { key: "Enter" })
    fireEvent.click(await screen.findByRole("menuitem", { name: "Hecho" }))
    expect(within(screen.getByRole("region", { name: "Hecho", hidden: true })).getByText("WEB-41")).toBeTruthy()
  })

  it("Chat IA detiene la respuesta sin darla por completa", async () => {
    await renderBlock("ia/chat.tsx")
    fireEvent.click(screen.getByText("Crear una agenda"))
    fireEvent.click(screen.getByRole("button", { name: "Detener" }))
    expect(screen.getByText("Respuesta detenida")).toBeTruthy()
    expect(screen.queryByText(/Sustitúyela/)).toBeNull()
  })

  it("Agente con herramientas no completa el plan sin permiso", async () => {
    await renderBlock("ia/agent.tsx")
    expect(screen.getByText("2 de 3")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Reembolsar" }))
    expect(screen.getByText("3 de 3")).toBeTruthy()
    expect(screen.getByText("Completado", { selector: "[data-slot=badge]" })).toBeTruthy()
  })
})
