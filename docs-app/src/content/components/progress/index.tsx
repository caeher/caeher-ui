import { defineDoc, RADIX, SHADCN } from "../types"

export default defineDoc({
  source: ["src/components/ui/progress.tsx"],
  links: [SHADCN("progress"), RADIX("progress")],
  imports: ["Progress"],
  anatomy: `<Progress value={60} />`,
  examples: [{ id: "basic", title: "Progreso animado" }],
  notes: ["Añade `aria-label` (o `aria-labelledby`) para describir qué progresa."],
  api: [
    {
      name: "Progress",
      extends: "Progress.Root de Radix",
      props: [
        { name: "value", type: "number | null", description: "De 0 a `max`. `null` = indeterminado." },
        { name: "max", type: "number", default: "100" },
      ],
    },
  ],
})
