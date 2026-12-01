import { defineDoc } from "../types"

export default defineDoc({
  source: ["src/components/caeher/date-picker.tsx"],
  links: [{ label: "React DayPicker", href: "https://daypicker.dev" }, { label: "date-fns", href: "https://date-fns.org" }],
  imports: ["DatePicker"],
  anatomy: `<DatePicker value={date} onChange={setDate} placeholder="Elige una fecha" />`,
  examples: [
    { id: "basic", title: "No controlado" },
    { id: "controlled", title: "Controlado" },
  ],
  notes: ["La fecha se muestra en formato largo en español (`PPP` de date-fns). Para un campo con etiqueta y error usa `DateField`."],
  api: [
    {
      name: "DatePicker",
      extends: "Button (salvo `value`, `defaultValue` y `onChange`)",
      props: [
        { name: "value", type: "Date", description: "Fecha seleccionada (controlado)." },
        { name: "defaultValue", type: "Date" },
        { name: "onChange", type: "(date: Date | undefined) => void" },
        { name: "placeholder", type: "string", default: '"Elige una fecha"' },
        { name: "disabled", type: "boolean" },
      ],
    },
  ],
})
