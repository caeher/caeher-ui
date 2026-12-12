import * as React from "react"
import FullCalendar from "@fullcalendar/react"
import dayGridPlugin from "@fullcalendar/daygrid"
import timeGridPlugin from "@fullcalendar/timegrid"
import listPlugin from "@fullcalendar/list"
import interactionPlugin from "@fullcalendar/interaction"
import esLocale from "@fullcalendar/core/locales/es"
import type { CalendarOptions, EventInput, PluginDef } from "@fullcalendar/core"
import { cn } from "../../lib/utils"

/**
 * Tonos de evento alineados con `StatusBadge`: cada uno usa los tokens del tema,
 * así que se adaptan solos al modo oscuro.
 */
type EventTone = "brand" | "info" | "success" | "warning" | "neutral"

const EVENT_TONES: Record<EventTone, { backgroundColor: string; borderColor: string; textColor: string }> = {
  brand: { backgroundColor: "var(--brand-subtle)", borderColor: "var(--primary)", textColor: "var(--brand-foreground)" },
  info: { backgroundColor: "var(--info-subtle)", borderColor: "var(--info)", textColor: "var(--info)" },
  success: { backgroundColor: "var(--success-subtle)", borderColor: "var(--success)", textColor: "var(--success)" },
  warning: { backgroundColor: "var(--warning-subtle)", borderColor: "var(--warning)", textColor: "var(--warning)" },
  neutral: { backgroundColor: "var(--secondary)", borderColor: "var(--border-strong)", textColor: "var(--foreground)" },
}

/** Evento de FullCalendar con un `tone` opcional del sistema Caeher. */
type EventCalendarEvent = EventInput & { tone?: EventTone }

/** Aplica los colores del tono salvo que el evento traiga los suyos. */
function applyTone(event: EventInput): EventInput {
  const tone = (event.tone ?? event.extendedProps?.tone) as EventTone | undefined
  const colors = tone ? EVENT_TONES[tone] : undefined
  if (!colors) return event
  return {
    ...event,
    backgroundColor: event.backgroundColor ?? event.color ?? colors.backgroundColor,
    borderColor: event.borderColor ?? event.color ?? colors.borderColor,
    textColor: event.textColor ?? colors.textColor,
    classNames: [...toArray(event.classNames), `caeher-event-${tone}`],
  }
}

function toArray(value: EventInput["classNames"]): string[] {
  if (!value) return []
  return Array.isArray(value) ? value : value.split(" ")
}

/** Variables de FullCalendar enlazadas a los tokens de Caeher. */
const THEME_VARS = {
  "--fc-small-font-size": "0.75rem",
  "--fc-page-bg-color": "var(--card)",
  "--fc-neutral-bg-color": "var(--muted)",
  "--fc-neutral-text-color": "var(--muted-foreground)",
  "--fc-border-color": "var(--border)",
  "--fc-button-text-color": "var(--foreground)",
  "--fc-button-bg-color": "var(--card)",
  "--fc-button-border-color": "var(--border-strong)",
  "--fc-button-hover-bg-color": "var(--secondary)",
  "--fc-button-hover-border-color": "var(--border-strong)",
  "--fc-button-active-bg-color": "var(--secondary)",
  "--fc-button-active-border-color": "var(--foreground)",
  "--fc-event-bg-color": "var(--primary)",
  "--fc-event-border-color": "var(--primary)",
  "--fc-event-text-color": "var(--primary-foreground)",
  "--fc-event-selected-overlay-color": "rgb(0 0 0 / 0.15)",
  "--fc-more-link-bg-color": "var(--secondary)",
  "--fc-more-link-text-color": "var(--foreground)",
  "--fc-non-business-color": "var(--muted)",
  "--fc-bg-event-color": "var(--success)",
  "--fc-bg-event-opacity": "0.15",
  "--fc-highlight-color": "color-mix(in oklab, var(--primary) 12%, transparent)",
  "--fc-today-bg-color": "color-mix(in oklab, var(--primary) 6%, transparent)",
  "--fc-now-indicator-color": "var(--primary)",
  "--fc-list-event-hover-bg-color": "var(--secondary)",
} as React.CSSProperties

/*
 * FullCalendar inyecta su CSS sin capa (@layer): estas utilidades llevan `!` para
 * ganar en la cascada. Solo ajustan forma y tipografía; el color va en THEME_VARS.
 */
const SKIN = [
  "text-[13px] text-card-foreground",
  // Barra de herramientas
  "[&_.fc-header-toolbar]:mb-4! [&_.fc-header-toolbar]:flex-wrap [&_.fc-header-toolbar]:gap-2",
  "[&_.fc-toolbar-title]:text-base! [&_.fc-toolbar-title]:font-semibold [&_.fc-toolbar-title]:capitalize [&_.fc-toolbar-title]:tracking-tight",
  // Botones con el aspecto de Button variant="outline" size="sm"
  "[&_.fc-button]:h-8 [&_.fc-button]:rounded-md! [&_.fc-button]:px-3! [&_.fc-button]:py-0! [&_.fc-button]:text-xs! [&_.fc-button]:font-medium [&_.fc-button]:capitalize [&_.fc-button]:shadow-none!",
  "[&_.fc-button:focus-visible]:ring-[3px]! [&_.fc-button:focus-visible]:ring-ring/30 [&_.fc-button:focus]:shadow-none!",
  "[&_.fc-button-active]:bg-foreground! [&_.fc-button-active]:text-background!",
  "[&_.fc-button:disabled]:opacity-50",
  // Rejilla
  "[&_.fc-scrollgrid]:overflow-hidden [&_.fc-scrollgrid]:rounded-xl!",
  "[&_.fc-col-header-cell]:bg-muted/50 [&_.fc-col-header-cell]:py-1.5 [&_.fc-col-header-cell]:text-[11px] [&_.fc-col-header-cell]:font-medium [&_.fc-col-header-cell]:tracking-[0.04em] [&_.fc-col-header-cell]:text-subtle-foreground [&_.fc-col-header-cell]:uppercase",
  "[&_.fc-daygrid-day-number]:font-mono [&_.fc-daygrid-day-number]:text-[11px] [&_.fc-daygrid-day-number]:text-muted-foreground",
  "[&_.fc-day-today_.fc-daygrid-day-number]:m-1 [&_.fc-day-today_.fc-daygrid-day-number]:grid [&_.fc-day-today_.fc-daygrid-day-number]:size-6 [&_.fc-day-today_.fc-daygrid-day-number]:place-items-center [&_.fc-day-today_.fc-daygrid-day-number]:rounded-full [&_.fc-day-today_.fc-daygrid-day-number]:bg-primary [&_.fc-day-today_.fc-daygrid-day-number]:p-0! [&_.fc-day-today_.fc-daygrid-day-number]:text-primary-foreground",
  "[&_.fc-timegrid-slot-label]:font-mono [&_.fc-timegrid-slot-label]:text-[11px] [&_.fc-timegrid-slot-label]:text-subtle-foreground",
  // Eventos
  "[&_.fc-event]:rounded-md! [&_.fc-event]:border-0! [&_.fc-event]:border-l-[3px]! [&_.fc-event]:px-1 [&_.fc-event]:text-[11.5px] [&_.fc-event]:font-medium",
  "[&_.fc-daygrid-dot-event]:bg-transparent! [&_.fc-list-event]:cursor-pointer",
  "[&_.fc-list]:rounded-xl! [&_.fc-list-day-cushion]:bg-muted/50! [&_.fc-list-day-cushion]:text-xs [&_.fc-list-day-cushion]:capitalize",
  "[&_a]:text-inherit [&_a]:no-underline",
].join(" ")

type EventCalendarProps = Omit<CalendarOptions, "events"> & {
  /** Eventos (array, URL JSON o función). Acepta `tone` para colorear con el tema. */
  events?: EventCalendarEvent[] | CalendarOptions["events"]
  /** Clases del contenedor. */
  className?: string
  /** Referencia al componente FullCalendar (`ref.current.getApi()`). */
  ref?: React.Ref<FullCalendar>
  /** Plugins extra que se suman a dayGrid, timeGrid, list e interaction. */
  extraPlugins?: PluginDef[]
}

/**
 * Calendario de eventos sobre FullCalendar, con el tema Caeher, español y lunes
 * como primer día. Acepta cualquier opción de FullCalendar.
 */
function EventCalendar({ className, ref, extraPlugins = [], plugins, eventDataTransform, ...options }: EventCalendarProps) {
  const rootRef = React.useRef<HTMLDivElement>(null)
  const transform = React.useCallback(
    (input: EventInput) => applyTone(eventDataTransform ? (eventDataTransform(input) ?? input) : input),
    [eventDataTransform]
  )

  // FullCalendar pinta los chevrons como `role="img"` sin nombre; el botón ya tiene
  // `title`/`aria-label`, así que el ícono es decorativo y se oculta a lectores de pantalla.
  React.useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const hideIcons = () => {
      root.querySelectorAll('.fc-icon[role="img"]').forEach((icon) => {
        icon.removeAttribute("role")
        icon.setAttribute("aria-hidden", "true")
      })
    }
    hideIcons()
    const observer = new MutationObserver(hideIcons)
    observer.observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ["role"] })
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={rootRef} data-slot="event-calendar" className={cn(SKIN, className)} style={THEME_VARS}>
      <FullCalendar
        ref={ref}
        plugins={plugins ?? [dayGridPlugin, timeGridPlugin, listPlugin, interactionPlugin, ...extraPlugins]}
        locale={esLocale}
        firstDay={1}
        initialView="dayGridMonth"
        headerToolbar={{ left: "prev,next today", center: "title", right: "dayGridMonth,timeGridWeek,listWeek" }}
        height="auto"
        dayMaxEvents
        nowIndicator
        eventDisplay="block"
        eventTimeFormat={{ hour: "2-digit", minute: "2-digit", hour12: false }}
        slotLabelFormat={{ hour: "2-digit", minute: "2-digit", hour12: false }}
        {...options}
        eventDataTransform={transform}
      />
    </div>
  )
}

export { EventCalendar, EVENT_TONES, type EventCalendarProps, type EventCalendarEvent, type EventTone }
