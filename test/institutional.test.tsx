import { afterEach, describe, expect, it } from "vitest"
import { cleanup, render, screen } from "@testing-library/react"
import { DescriptionItem, DescriptionList, StatCard, Timeline, TimelineItem } from "../src"
import { EventCalendar } from "../src/components/plugins/event-calendar"

afterEach(cleanup)

describe("Timeline", () => {
  it("renderiza una lista ordenada con título, fecha, tono y detalle", () => {
    render(
      <Timeline>
        <TimelineItem title="Solicitud enviada" time="12/11/2026" tone="info">
          Con carta adjunta
        </TimelineItem>
        <TimelineItem title="Aprobado" tone="success" />
      </Timeline>
    )
    const list = screen.getByRole("list")
    expect(list.tagName).toBe("OL")
    const items = screen.getAllByRole("listitem")
    expect(items).toHaveLength(2)
    expect(items[0].getAttribute("data-tone")).toBe("info")
    expect(screen.getByText("12/11/2026")).toBeTruthy()
    expect(screen.getByText("Con carta adjunta")).toBeTruthy()
  })
})

describe("DescriptionList", () => {
  it("genera pares dt/dd desde items y desde hijos", () => {
    const { container } = render(
      <DescriptionList columns={3} items={[{ term: "Carné", description: "MR21034" }]}>
        <DescriptionItem term="Observaciones" span>
          Ninguna
        </DescriptionItem>
      </DescriptionList>
    )
    const dl = container.querySelector("dl")!
    expect(dl.getAttribute("data-columns")).toBe("3")
    expect([...dl.querySelectorAll("dt")].map((n) => n.textContent)).toEqual(["Carné", "Observaciones"])
    expect([...dl.querySelectorAll("dd")].map((n) => n.textContent)).toEqual(["MR21034", "Ninguna"])
  })
})

describe("StatCard con tendencia", () => {
  it("anuncia el sentido y colorea según si es positiva", () => {
    const { container } = render(
      <>
        <StatCard label="Aprobadas" value="94" trend={{ value: "+4 %", direction: "up" }} />
        <StatCard label="Rechazadas" value="11" trend={{ value: "+3", direction: "up", positive: false }} />
      </>
    )
    const trends = container.querySelectorAll('[data-slot="stat-trend"]')
    expect(trends).toHaveLength(2)
    expect(trends[0].textContent).toBe("Sube: +4 %")
    expect(trends[0].className).toContain("text-success")
    expect(trends[1].className).toContain("text-brand-foreground")
  })
})

describe("EventCalendar", () => {
  it("monta FullCalendar en español y aplica los colores del tono", async () => {
    const { container } = render(
      <EventCalendar
        initialDate="2026-12-01"
        events={[
          { title: "Defensa de tesis", start: "2026-12-10", tone: "brand" },
          { title: "Con color propio", start: "2026-12-11", tone: "info", color: "rgb(1, 2, 3)" },
        ]}
      />
    )
    expect(container.querySelector('[data-slot="event-calendar"] .fc')).toBeTruthy()
    expect(screen.getByRole("button", { name: /hoy/i })).toBeTruthy()

    const event = await screen.findByText("Defensa de tesis")
    const el = event.closest(".fc-event") as HTMLElement
    expect(el.className).toContain("caeher-event-brand")
    expect(el.style.backgroundColor).toBe("var(--brand-subtle)")

    const custom = (await screen.findByText("Con color propio")).closest(".fc-event") as HTMLElement
    expect(custom.style.backgroundColor).toBe("rgb(1, 2, 3)")
  })
})
