import { defineDoc, SHADCN } from "../types"

export default defineDoc({
  source: ["src/components/ui/spinner.tsx"],
  links: [SHADCN("spinner")],
  imports: ["Spinner"],
  anatomy: `<Spinner />`,
  examples: [{ id: "basic", title: "Tamaños y en botones", description: "Ajusta el tamaño con `size-*` y el color con `text-*`." }],
  api: [{ name: "Spinner", extends: 'React.ComponentProps<"svg">', description: 'Incluye `role="status"` y `aria-label="Loading"`.' }],
})
