import { defineDoc, FIELD_BASE_PROPS } from "../types"

export default defineDoc({
  source: ["src/components/fields/choice.tsx"],
  imports: ["MultiSelectField"],
  anatomy: `<MultiSelectField label="Lenguajes" options={[{ value, label }]} maxBadges={3} />`,
  examples: [{ id: "basic", title: "Selección múltiple", description: "Pasadas `maxBadges` etiquetas, el resto se resume como «+n»." }],
  api: [
    {
      name: "MultiSelectField",
      props: [
        ...FIELD_BASE_PROPS,
        { name: "options", type: "ComboboxOption[]", required: true },
        { name: "value / defaultValue", type: "string[]" },
        { name: "onValueChange", type: "(value: string[]) => void" },
        { name: "maxBadges", type: "number", default: "3", description: "Etiquetas visibles antes de «+n»." },
        { name: "placeholder / searchPlaceholder / emptyText", type: "string" },
        { name: "name", type: "string" },
      ],
    },
  ],
})
