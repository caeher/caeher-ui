import { defineDoc, RADIX, SHADCN } from "../types"

export default defineDoc({
  source: ["src/components/ui/aspect-ratio.tsx"],
  links: [SHADCN("aspect-ratio"), RADIX("aspect-ratio")],
  imports: ["AspectRatio"],
  anatomy: `
<AspectRatio ratio={16 / 9}>
  <img />
</AspectRatio>`,
  examples: [{ id: "basic", title: "16:9 y 1:1" }],
  api: [
    {
      name: "AspectRatio",
      extends: "AspectRatio.Root de Radix",
      props: [{ name: "ratio", type: "number", default: "1", description: "Ancho / alto, p. ej. `16 / 9`." }],
    },
  ],
})
