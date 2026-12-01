import { defineDoc, SHADCN } from "../types"

export default defineDoc({
  source: ["src/components/ui/calendar.tsx"],
  links: [SHADCN("calendar"), { label: "React DayPicker", href: "https://daypicker.dev/docs/selection-modes" }],
  imports: ["Calendar"],
  anatomy: `<Calendar mode="single" selected={date} onSelect={setDate} />`,
  examples: [
    { id: "single", title: "Una fecha" },
    { id: "range", title: "Rango", description: '`mode="range"` con dos meses y días pasados desactivados.' },
  ],
  api: [
    {
      name: "Calendar",
      extends: "DayPicker de react-day-picker",
      props: [
        { name: "mode", type: '"single" | "multiple" | "range"' },
        { name: "selected", type: "Date | Date[] | DateRange" },
        { name: "onSelect", type: "(value) => void" },
        { name: "numberOfMonths", type: "number", default: "1" },
        { name: "disabled", type: "Matcher | Matcher[]", description: "Días no seleccionables, p. ej. `{ before: new Date() }`." },
        { name: "captionLayout", type: '"label" | "dropdown" | "dropdown-months" | "dropdown-years"', default: '"label"' },
        { name: "showOutsideDays", type: "boolean", default: "true" },
        { name: "buttonVariant", type: 'ButtonProps["variant"]', default: '"ghost"', description: "Variante de los botones de navegación." },
      ],
    },
    { name: "CalendarDayButton", description: "Botón de día; úsalo en `components={{ DayButton }}` para personalizarlo." },
  ],
})
