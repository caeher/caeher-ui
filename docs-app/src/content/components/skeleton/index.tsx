import { defineDoc, SHADCN } from "../types"

export default defineDoc({
  source: ["src/components/ui/skeleton.tsx"],
  links: [SHADCN("skeleton")],
  imports: ["Skeleton"],
  anatomy: `<Skeleton className="h-4 w-32" />`,
  examples: [{ id: "basic", title: "Tarjeta cargando", description: "Da forma al esqueleto con clases de tamaño y radio." }],
  api: [{ name: "Skeleton", extends: 'React.ComponentProps<"div">' }],
})
