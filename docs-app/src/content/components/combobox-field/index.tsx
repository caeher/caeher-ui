import { defineDoc, FIELD_BASE_PROPS } from "../types"

export default defineDoc({
  source: ["src/components/fields/choice.tsx"],
  imports: ["ComboboxField", "type ComboboxOption"],
  anatomy: `<ComboboxField label="Ciudad" options={[{ value, label }]} searchPlaceholder="Buscar…" />`,
  examples: [{ id: "basic", title: "Select con búsqueda", description: "Por defecto (`clearable`), elegir de nuevo la opción seleccionada la quita." }],
  api: [
    {
      name: "ComboboxField",
      props: [
        ...FIELD_BASE_PROPS,
        { name: "options", type: "{ value: string; label: string; disabled?: boolean }[]", required: true },
        { name: "value / defaultValue", type: "string" },
        { name: "onValueChange", type: "(value: string) => void" },
        { name: "placeholder", type: "string" },
        { name: "searchPlaceholder", type: "string" },
        { name: "emptyText", type: "string", description: "Texto cuando no hay coincidencias." },
        { name: "clearable", type: "boolean", default: "true" },
        { name: "name", type: "string" },
      ],
    },
  ],
})
