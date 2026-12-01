import { defineDoc, FIELD_BASE_PROPS } from "../types"

export default defineDoc({
  source: ["src/components/fields/inputs.tsx"],
  imports: ["TagsField"],
  anatomy: `<TagsField label="Etiquetas" max={5} validate={(tag) => boolean} />`,
  examples: [
    { id: "basic", title: "Etiquetas libres", description: "Enter o coma añaden la etiqueta; Retroceso con el campo vacío borra la última." },
    { id: "validate", title: "Con validación y máximo" },
  ],
  api: [
    {
      name: "TagsField",
      props: [
        ...FIELD_BASE_PROPS,
        { name: "value / defaultValue", type: "string[]" },
        { name: "onValueChange", type: "(tags: string[]) => void" },
        { name: "placeholder", type: "string" },
        { name: "max", type: "number", description: "Máximo de etiquetas." },
        { name: "allowDuplicates", type: "boolean", default: "false" },
        { name: "validate", type: "(tag: string) => boolean", description: "Devuelve `false` para rechazar una etiqueta." },
        { name: "name", type: "string" },
      ],
    },
  ],
})
