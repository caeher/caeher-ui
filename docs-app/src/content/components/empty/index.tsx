import { defineDoc, SHADCN } from "../types"

export default defineDoc({
  source: ["src/components/ui/empty.tsx"],
  links: [SHADCN("empty")],
  imports: ["Empty", "EmptyHeader", "EmptyMedia", "EmptyTitle", "EmptyDescription", "EmptyContent"],
  anatomy: `
<Empty>
  <EmptyHeader>
    <EmptyMedia variant="icon" />
    <EmptyTitle />
    <EmptyDescription />
  </EmptyHeader>
  <EmptyContent />
</Empty>`,
  examples: [
    { id: "basic", title: "Sin resultados" },
    { id: "outline", title: "Con borde", description: "Añade un borde discontinuo con `className` para zonas de carga." },
  ],
  api: [
    { name: "Empty", extends: 'React.ComponentProps<"div">' },
    { name: "EmptyMedia", extends: 'React.ComponentProps<"div">', props: [{ name: "variant", type: '"default" | "icon"', default: '"default"', description: "`icon` dibuja un fondo cuadrado tras el icono." }] },
    { name: "EmptyHeader / EmptyTitle / EmptyDescription / EmptyContent", extends: 'React.ComponentProps<"div">' },
  ],
})
