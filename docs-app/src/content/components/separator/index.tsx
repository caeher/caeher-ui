import { defineDoc, RADIX, SHADCN } from "../types"

export default defineDoc({
  source: ["src/components/ui/separator.tsx"],
  links: [SHADCN("separator"), RADIX("separator")],
  imports: ["Separator"],
  anatomy: `<Separator orientation="horizontal" />`,
  examples: [{ id: "basic", title: "Horizontal y vertical" }],
  api: [
    {
      name: "Separator",
      extends: "Separator.Root de Radix",
      props: [
        { name: "orientation", type: '"horizontal" | "vertical"', default: '"horizontal"' },
        { name: "decorative", type: "boolean", default: "true", description: "`false` lo expone como `role=\"separator\"` a tecnologías de asistencia." },
      ],
    },
  ],
})
