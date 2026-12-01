import { defineDoc, FIELD_BASE_PROPS } from "../types"

export default defineDoc({
  source: ["src/components/fields/inputs.tsx"],
  imports: ["TextareaField"],
  anatomy: `<TextareaField label="Bio" maxLength={160} showCount />`,
  examples: [{ id: "basic", title: "Con contador", description: "`showCount` muestra `n / maxLength` y requiere `maxLength`." }],
  api: [
    {
      name: "TextareaField",
      extends: 'React.ComponentProps<"textarea">',
      props: [...FIELD_BASE_PROPS, { name: "showCount", type: "boolean", default: "false", description: "Contador de caracteres (requiere `maxLength`)." }],
    },
  ],
})
