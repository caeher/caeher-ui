import { defineDoc, RADIX, SHADCN } from "../types"

export default defineDoc({
  source: ["src/components/ui/tooltip.tsx"],
  links: [SHADCN("tooltip"), RADIX("tooltip")],
  imports: ["TooltipProvider", "Tooltip", "TooltipTrigger", "TooltipContent"],
  anatomy: `
<TooltipProvider>
  <Tooltip>
    <TooltipTrigger />
    <TooltipContent />
  </Tooltip>
</TooltipProvider>`,
  examples: [
    { id: "basic", title: "Botón de icono" },
    { id: "sides", title: "Posición", description: "`side` en `TooltipContent` coloca la ayuda en cualquier lado." },
  ],
  notes: [
    "Envuelve la app una vez en `TooltipProvider` para compartir retrasos entre tooltips.",
    "El tooltip complementa a una etiqueta accesible (`aria-label`), no la sustituye.",
  ],
  api: [
    { name: "TooltipProvider", extends: "Tooltip.Provider de Radix", props: [{ name: "delayDuration", type: "number", default: "0" }] },
    { name: "Tooltip", extends: "Tooltip.Root de Radix", props: [{ name: "open / onOpenChange", type: "boolean / (open: boolean) => void" }] },
    { name: "TooltipTrigger", extends: "Tooltip.Trigger de Radix", description: "Usa `asChild` para no anidar botones." },
    {
      name: "TooltipContent",
      extends: "Tooltip.Content de Radix",
      props: [
        { name: "side", type: '"top" | "right" | "bottom" | "left"', default: '"top"' },
        { name: "sideOffset", type: "number", default: "0" },
      ],
    },
  ],
})
