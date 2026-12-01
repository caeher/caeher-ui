import { defineDoc, FIELD_BASE_PROPS, RADIX } from "../types"

export default defineDoc({
  source: ["src/components/fields/choice.tsx"],
  links: [RADIX("checkbox")],
  imports: ["CheckboxField"],
  anatomy: `<CheckboxField label="Acepto los términos" hint="Ayuda" error="Error" />`,
  examples: [{ id: "basic", title: "Casilla con texto" }],
  api: [
    {
      name: "CheckboxField",
      extends: "Checkbox (salvo id, required y disabled, que vienen de las props de campo)",
      props: [
        ...FIELD_BASE_PROPS,
        { name: "checked / defaultChecked", type: 'boolean | "indeterminate"' },
        { name: "onCheckedChange", type: '(checked: boolean | "indeterminate") => void' },
      ],
    },
  ],
})
