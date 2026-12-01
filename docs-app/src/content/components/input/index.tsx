import { defineDoc, SHADCN } from "../types"

export default defineDoc({
  source: ["src/components/ui/input.tsx"],
  links: [SHADCN("input")],
  imports: ["Input"],
  anatomy: `<Input type="text" />`,
  examples: [
    { id: "basic", title: "Tipos y estados" },
    { id: "file", title: "Archivo" },
  ],
  notes: ["Para etiqueta, ayuda, error y addons usa `TextField` o `InputGroup`."],
  api: [{ name: "Input", extends: 'React.ComponentProps<"input">', description: "Muestra el estilo de error con `aria-invalid`." }],
})
