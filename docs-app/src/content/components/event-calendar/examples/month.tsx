import { EventCalendar, type EventCalendarEvent } from "@caeher/ui/event-calendar"

/** Fecha ISO dentro del mes actual (así la demo siempre tiene eventos visibles). */
function day(d: number, time?: string) {
  const now = new Date()
  const date = new Date(now.getFullYear(), now.getMonth(), d)
  const iso = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`
  return time ? `${iso}T${time}` : iso
}

const events: EventCalendarEvent[] = [
  { title: "Inscripción de proyectos", start: day(2), end: day(6), tone: "info" },
  { title: "Comité de proyección social", start: day(8, "09:00"), tone: "brand" },
  { title: "Entrega de informes", start: day(12), tone: "warning" },
  { title: "Defensa de tesis · MR21034", start: day(15, "14:00"), tone: "brand" },
  { title: "Feria de servicio social", start: day(19), end: day(21), tone: "success" },
  { title: "Revisión de expedientes", start: day(22, "10:30"), tone: "neutral" },
  { title: "Cierre de ciclo", start: day(27), tone: "warning" },
]

export default function EventCalendarMonth() {
  return <EventCalendar className="w-full" events={events} />
}
