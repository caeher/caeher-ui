import { defineDoc } from "../types"

const PEERS = [
  "@fullcalendar/core",
  "@fullcalendar/react",
  "@fullcalendar/daygrid",
  "@fullcalendar/timegrid",
  "@fullcalendar/list",
  "@fullcalendar/interaction",
]

export default defineDoc({
  source: ["src/components/plugins/event-calendar.tsx"],
  links: [
    { label: "FullCalendar", href: "https://fullcalendar.io/docs" },
    { label: "FullCalendar React", href: "https://fullcalendar.io/docs/react" },
  ],
  imports: ["EventCalendar", "type EventCalendarEvent"],
  importFrom: "@caeher/ui/event-calendar",
  peers: PEERS,
  anatomy: `
<EventCalendar
  events={[{ title: "Defensa de tesis", start: "2026-12-10T09:00", tone: "brand" }]}
  initialView="dayGridMonth"
/>`,
  examples: [
    {
      id: "month",
      title: "Calendario académico",
      description: "Vista mensual con `tone` por evento: los colores salen de los tokens del tema y cambian solos en modo oscuro.",
      align: "start",
      minHeight: 560,
    },
    {
      id: "week",
      title: "Agenda semanal editable",
      description: "Con `selectable` y `editable` se crean eventos arrastrando sobre la rejilla y se mueven con el ratón.",
      align: "start",
      minHeight: 560,
    },
    {
      id: "agenda",
      title: "Lista de próximos eventos",
      description: '`initialView="listMonth"` y una barra de herramientas mínima para paneles laterales.',
      align: "start",
    },
  ],
  notes: [
    "Es un complemento opcional: se importa desde `@caeher/ui/event-calendar` y FullCalendar v6 queda como peer dependency, así que no pesa en las apps que no lo usan.",
    "Viene en español, con lunes como primer día, horas en formato de 24 h y alto automático. Cualquier opción de FullCalendar sobrescribe estos valores.",
    "Los colores se enlazan a las variables `--fc-*` sobre los tokens de Caeher; con `styles.css` o con `theme.css` + Tailwind no hace falta CSS adicional.",
    "Usa `ref` para la API imperativa (`ref.current?.getApi().gotoDate(...)`).",
  ],
  api: [
    {
      name: "EventCalendar",
      extends: "CalendarOptions (FullCalendar)",
      props: [
        {
          name: "events",
          type: "EventCalendarEvent[] | EventSourceInput",
          description: "Eventos en array, URL JSON o función. Cada evento acepta `tone`.",
        },
        {
          name: "event.tone",
          type: '"brand" | "info" | "success" | "warning" | "neutral"',
          description: "Color del evento según el tema. `color`, `backgroundColor` y `textColor` explícitos tienen prioridad.",
        },
        { name: "initialView", type: "string", default: '"dayGridMonth"', description: "También `timeGridWeek`, `timeGridDay`, `listWeek`, `listMonth`…" },
        {
          name: "headerToolbar",
          type: "ToolbarInput | false",
          default: '{ left: "prev,next today", center: "title", right: "dayGridMonth,timeGridWeek,listWeek" }',
        },
        { name: "extraPlugins", type: "PluginDef[]", description: "Plugins que se suman a dayGrid, timeGrid, list e interaction (p. ej. rrule)." },
        { name: "plugins", type: "PluginDef[]", description: "Sustituye por completo la lista de plugins." },
        { name: "ref", type: "React.Ref<FullCalendar>", description: "Acceso a `getApi()`." },
        { name: "className", type: "string", description: "Clases del contenedor." },
      ],
    },
  ],
})
