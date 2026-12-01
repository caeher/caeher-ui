import { defineDoc, RADIX, SHADCN } from "../types"

export default defineDoc({
  source: ["src/components/ui/popover.tsx"],
  links: [SHADCN("popover"), RADIX("popover")],
  imports: ["Popover", "PopoverTrigger", "PopoverContent", "PopoverHeader", "PopoverTitle", "PopoverDescription"],
  anatomy: `
<Popover>
  <PopoverTrigger />
  <PopoverAnchor />
  <PopoverContent>
    <PopoverHeader>
      <PopoverTitle />
      <PopoverDescription />
    </PopoverHeader>
  </PopoverContent>
</Popover>`,
  examples: [{ id: "basic", title: "Formulario en popover" }],
  api: [
    {
      name: "Popover",
      extends: "Popover.Root de Radix",
      props: [
        { name: "open / onOpenChange", type: "boolean / (open: boolean) => void" },
        { name: "modal", type: "boolean", default: "false" },
      ],
    },
    {
      name: "PopoverContent",
      extends: "Popover.Content de Radix",
      props: [
        { name: "side", type: '"top" | "right" | "bottom" | "left"', default: '"bottom"' },
        { name: "align", type: '"start" | "center" | "end"', default: '"center"' },
        { name: "sideOffset", type: "number", default: "4" },
      ],
    },
    { name: "PopoverAnchor", extends: "Popover.Anchor de Radix", description: "Posiciona el contenido respecto a otro elemento." },
    { name: "PopoverHeader / PopoverTitle / PopoverDescription", description: "Cabecera opcional con título y descripción." },
  ],
})
