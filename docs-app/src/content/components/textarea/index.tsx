import { defineDoc, SHADCN } from "../types"

export default defineDoc({
  source: ["src/components/ui/textarea.tsx"],
  links: [SHADCN("textarea")],
  imports: ["Textarea"],
  anatomy: `<Textarea />`,
  examples: [{ id: "basic", title: "Básico y desactivado", description: "Crece con el contenido (`field-sizing: content`)." }],
  notes: ["`TextareaField` añade etiqueta, ayuda, error y contador de caracteres."],
  api: [{ name: "Textarea", extends: 'React.ComponentProps<"textarea">' }],
})
