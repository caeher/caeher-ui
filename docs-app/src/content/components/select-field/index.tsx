import { defineDoc, FIELD_BASE_PROPS, RADIX } from "../types"

export default defineDoc({
  source: ["src/components/fields/choice.tsx"],
  links: [RADIX("select")],
  imports: ["SelectField", "type SelectOption", "type SelectOptionGroup"],
  anatomy: `
<SelectField
  label="País"
  placeholder="Elige uno"
  options={[{ value, label, disabled }, { label: "Grupo", options: [...] }]}
/>`,
  examples: [
    { id: "basic", title: "Opciones planas" },
    { id: "groups", title: "Opciones agrupadas", description: "Un objeto con `label` y `options` crea un grupo con encabezado." },
  ],
  api: [
    {
      name: "SelectField",
      props: [
        ...FIELD_BASE_PROPS,
        { name: "options", type: "Array<SelectOption | SelectOptionGroup>", required: true },
        { name: "value / defaultValue", type: "string" },
        { name: "onValueChange", type: "(value: string) => void" },
        { name: "placeholder", type: "string" },
        { name: "name", type: "string", description: "Para formularios nativos." },
        { name: "size", type: '"sm" | "default"', default: '"default"' },
        { name: "className", type: "string", description: "Clases del botón." },
      ],
    },
    { name: "SelectOption", props: [{ name: "value", type: "string", required: true }, { name: "label", type: "React.ReactNode", required: true }, { name: "disabled", type: "boolean" }] },
    { name: "SelectOptionGroup", props: [{ name: "label", type: "string", required: true }, { name: "options", type: "SelectOption[]", required: true }] },
  ],
})
