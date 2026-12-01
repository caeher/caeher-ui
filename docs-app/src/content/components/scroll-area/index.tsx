import { defineDoc, RADIX, SHADCN } from "../types"

export default defineDoc({
  source: ["src/components/ui/scroll-area.tsx"],
  links: [SHADCN("scroll-area"), RADIX("scroll-area")],
  imports: ["ScrollArea", "ScrollBar"],
  anatomy: `
<ScrollArea>
  Contenido
  <ScrollBar orientation="horizontal" />
</ScrollArea>`,
  examples: [
    { id: "basic", title: "Vertical" },
    { id: "horizontal", title: "Horizontal", description: "Añade `<ScrollBar orientation=\"horizontal\" />` para el scroll lateral." },
  ],
  api: [
    {
      name: "ScrollArea",
      extends: "ScrollArea.Root de Radix",
      description: "Incluye una `ScrollBar` vertical.",
      props: [{ name: "type", type: '"auto" | "always" | "scroll" | "hover"', default: '"hover"', description: "Cuándo se muestran las barras." }],
    },
    { name: "ScrollBar", extends: "ScrollArea.Scrollbar de Radix", props: [{ name: "orientation", type: '"vertical" | "horizontal"', default: '"vertical"' }] },
  ],
})
