import { defineDoc } from "../types"

export default defineDoc({
  source: ["src/components/caeher/tip.tsx"],
  links: [{ label: "Inspirado en UI Thing", href: "https://uithing.com/goodies/vue-tippy" }],
  imports: ["Tip"],
  anatomy: `<Tip content="Descargar acta">
  <Button>…</Button>
</Tip>`,
  examples: [
    { id: "basic", title: "Posición y tono", description: "Envuelve un elemento enfocable y pasa `content`." },
    { id: "follow", title: "Seguir al cursor", description: "`followCursor` mueve la ayuda a lo largo del lado elegido." },
  ],
  notes: ["Es un atajo de `Tooltip` y no necesita `TooltipProvider`. Para contenido interactivo usa `Popover` o `HoverCard`.", "En un botón que solo tiene ícono, añade también `aria-label`."],
  api: [
    {
      name: "Tip",
      props: [
        { name: "content", type: "React.ReactNode", required: true },
        { name: "children", type: "React.ReactElement", required: true },
        { name: "delay", type: "number", default: "200", description: "Milisegundos." },
        { name: "side", type: '"top" | "right" | "bottom" | "left"', default: '"top"' },
        { name: "tone", type: '"dark" | "light"', default: '"dark"' },
        { name: "followCursor", type: "boolean", default: "false" },
        { name: "open / defaultOpen", type: "boolean" },
        { name: "onOpenChange", type: "(open: boolean) => void" },
      ],
    },
  ],
})
