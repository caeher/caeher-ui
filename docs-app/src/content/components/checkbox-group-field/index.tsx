import { defineDoc, FIELD_BASE_PROPS } from "../types"

export default defineDoc({
  source: ["src/components/fields/choice.tsx"],
  imports: ["CheckboxGroupField", "type ChoiceOption"],
  anatomy: `<CheckboxGroupField label="Intereses" options={[{ value, label, description }]} optionsLayout="col" />`,
  examples: [
    { id: "basic", title: "Con descripciones" },
    { id: "row", title: "Opciones en fila", description: '`optionsLayout="row"` distribuye las opciones horizontalmente.' },
  ],
  api: [
    {
      name: "CheckboxGroupField",
      description: "Se renderiza como `fieldset` con `legend`.",
      props: [
        ...FIELD_BASE_PROPS,
        { name: "options", type: "ChoiceOption[]", required: true },
        { name: "value / defaultValue", type: "string[]" },
        { name: "onValueChange", type: "(value: string[]) => void" },
        { name: "optionsLayout", type: '"col" | "row"', default: '"col"' },
        { name: "name", type: "string" },
      ],
    },
    {
      name: "ChoiceOption",
      props: [
        { name: "value", type: "string", required: true },
        { name: "label", type: "React.ReactNode", required: true },
        { name: "description", type: "React.ReactNode" },
        { name: "disabled", type: "boolean" },
      ],
    },
  ],
})
