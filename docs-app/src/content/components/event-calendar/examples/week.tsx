import * as React from "react"
import type { DateSelectArg, EventChangeArg } from "@fullcalendar/core"
import { toast } from "sonner"
import { EventCalendar, type EventCalendarEvent } from "@caeher/ui/event-calendar"

function at(offsetDays: number, time: string) {
  const date = new Date()
  date.setDate(date.getDate() + offsetDays)
  const iso = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`
  return `${iso}T${time}`
}

export default function EventCalendarWeek() {
  const [events, setEvents] = React.useState<EventCalendarEvent[]>([
    { id: "1", title: "Asesoría de proyecto", start: at(0, "09:00"), end: at(0, "10:30"), tone: "brand" },
    { id: "2", title: "Visita a la organización", start: at(1, "13:00"), end: at(1, "16:00"), tone: "success" },
    { id: "3", title: "Revisión de horas", start: at(2, "11:00"), end: at(2, "12:00"), tone: "info" },
  ])

  function handleSelect({ startStr, endStr, view }: DateSelectArg) {
    view.calendar.unselect()
    setEvents((prev) => [...prev, { id: String(Date.now()), title: "Nueva reunión", start: startStr, end: endStr, tone: "warning" }])
    toast.success("Reunión agendada")
  }

  function handleChange({ event }: EventChangeArg) {
    setEvents((prev) => prev.map((e) => (e.id === event.id ? { ...e, start: event.startStr, end: event.endStr } : e)))
  }

  return (
    <EventCalendar
      className="w-full"
      initialView="timeGridWeek"
      headerToolbar={{ left: "prev,next today", center: "title", right: "timeGridWeek,timeGridDay" }}
      slotMinTime="07:00:00"
      slotMaxTime="18:00:00"
      allDaySlot={false}
      businessHours={{ daysOfWeek: [1, 2, 3, 4, 5], startTime: "08:00", endTime: "16:00" }}
      selectable
      selectMirror
      editable
      events={events}
      select={handleSelect}
      eventChange={handleChange}
    />
  )
}
