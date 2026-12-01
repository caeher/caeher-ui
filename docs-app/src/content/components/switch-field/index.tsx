import { defineDoc, FIELD_BASE_PROPS, RADIX } from "../types"

export default defineDoc({
  source: ["src/components/fields/choice.tsx"],
  links: [RADIX("switch")],
  imports: ["SwitchField"],
  anatomy: `<SwitchField label="Notificaciones" hint="Ayuda" orientation="row" />`,
  examples: [
    { id: "basic", title: "Interruptor con texto" },
    { id: "row", title: "Ajustes en fila", description: '`orientation="row"` alinea etiqueta y ayuda a la izquierda y el interruptor a la derecha.' },
  ],
  api: [
    {
      name: "SwitchField",
      extends: "Switch (salvo id, required y disabled)",
      props: [
        ...FIELD_BASE_PROPS,
        { name: "checked / defaultChecked", type: "boolean" },
        { name: "onCheckedChange", type: "(checked: boolean) => void" },
      ],
    },
  ],
})
