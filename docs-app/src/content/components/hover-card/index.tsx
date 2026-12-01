import { defineDoc, RADIX, SHADCN } from "../types"

export default defineDoc({
  source: ["src/components/ui/hover-card.tsx"],
  links: [SHADCN("hover-card"), RADIX("hover-card")],
  imports: ["HoverCard", "HoverCardTrigger", "HoverCardContent"],
  anatomy: `
<HoverCard>
  <HoverCardTrigger />
  <HoverCardContent />
</HoverCard>`,
  examples: [{ id: "basic", title: "Perfil al pasar el cursor" }],
  notes: ["Solo para usuarios con ratón: no pongas en el contenido información que no esté accesible de otra forma."],
  api: [
    {
      name: "HoverCard",
      extends: "HoverCard.Root de Radix",
      props: [
        { name: "openDelay", type: "number", default: "700" },
        { name: "closeDelay", type: "number", default: "300" },
        { name: "open / onOpenChange", type: "boolean / (open: boolean) => void" },
      ],
    },
    {
      name: "HoverCardContent",
      extends: "HoverCard.Content de Radix",
      props: [
        { name: "side", type: '"top" | "right" | "bottom" | "left"', default: '"bottom"' },
        { name: "align", type: '"start" | "center" | "end"', default: '"center"' },
        { name: "sideOffset", type: "number", default: "4" },
      ],
    },
  ],
})
