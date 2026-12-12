import { EventCalendar, type EventCalendarEvent } from "@caeher/ui/event-calendar"

function day(d: number, time?: string) {
  const now = new Date()
  const date = new Date(now.getFullYear(), now.getMonth(), d)
  const iso = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`
  return time ? `${iso}T${time}` : iso
}

const events: EventCalendarEvent[] = [
  { title: "Comité de proyección social", start: day(8, "09:00"), end: day(8, "11:00"), tone: "brand" },
  { title: "Entrega de informes parciales", start: day(12), tone: "warning" },
  { title: "Defensa de tesis · MR21034", start: day(15, "14:00"), end: day(15, "15:30"), tone: "brand" },
  { title: "Feria de servicio social", start: day(19), end: day(21), tone: "success" },
  { title: "Cierre de ciclo", start: day(27), tone: "info" },
]

export default function EventCalendarAgenda() {
  return (
    <EventCalendar
      className="w-full max-w-md"
      initialView="listMonth"
      headerToolbar={{ left: "title", center: "", right: "prev,next" }}
      events={events}
    />
  )
}
