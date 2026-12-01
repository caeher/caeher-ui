import { defineDoc, FIELD_BASE_PROPS } from "../types"

export default defineDoc({
  source: ["src/components/fields/date.tsx"],
  links: [{ label: "React DayPicker", href: "https://daypicker.dev" }],
  imports: ["DateField", "DateRangeField"],
  anatomy: `
<DateField label="Fecha" name="fecha" />
<DateRangeField label="Rango" nameFrom="desde" nameTo="hasta" numberOfMonths={2} />`,
  examples: [
    { id: "basic", title: "Una fecha" },
    { id: "range", title: "Rango de fechas" },
  ],
  notes: ["Con `name` (o `nameFrom` / `nameTo`) se envía un input oculto con la fecha en formato `yyyy-MM-dd`."],
  api: [
    {
      name: "DateField",
      props: [
        ...FIELD_BASE_PROPS,
        { name: "value / defaultValue", type: "Date" },
        { name: "onValueChange", type: "(date: Date | undefined) => void" },
        { name: "placeholder", type: "string" },
        { name: "name", type: "string" },
      ],
    },
    {
      name: "DateRangeField",
      props: [
        { name: "value / defaultValue", type: "DateRange", description: "`{ from?: Date; to?: Date }` de react-day-picker." },
        { name: "onValueChange", type: "(range: DateRange | undefined) => void" },
        { name: "numberOfMonths", type: "number", default: "2" },
        { name: "nameFrom / nameTo", type: "string" },
        { name: "placeholder", type: "string" },
      ],
    },
  ],
})
