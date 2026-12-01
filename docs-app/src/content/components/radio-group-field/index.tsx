import { defineDoc, FIELD_BASE_PROPS } from "../types"

export default defineDoc({
  source: ["src/components/fields/choice.tsx"],
  imports: ["RadioGroupField"],
  anatomy: `<RadioGroupField label="Plan" options={[{ value, label, description }]} optionsLayout="col" />`,
  examples: [
    { id: "basic", title: "Con descripciones" },
    { id: "row", title: "En fila" },
  ],
  api: [
    {
      name: "RadioGroupField",
      props: [
        ...FIELD_BASE_PROPS,
        { name: "options", type: "ChoiceOption[]", required: true },
        { name: "value / defaultValue", type: "string" },
        { name: "onValueChange", type: "(value: string) => void" },
        { name: "optionsLayout", type: '"col" | "row"', default: '"col"' },
        { name: "name", type: "string" },
      ],
    },
  ],
})
