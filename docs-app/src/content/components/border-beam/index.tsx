import { defineDoc } from "../types"

export default defineDoc({
  source: ["src/components/caeher/decorations.tsx"],
  links: [{ label: "Inspirado en UI Thing", href: "https://uithing.com/goodies/border-beam" }, { label: "Magic UI", href: "https://magicui.design/docs/components/border-beam" }],
  imports: ["BorderBeam"],
  anatomy: `<Card className="relative">
  …
  <BorderBeam />
</Card>`,
  examples: [
    { id: "basic", title: "En una tarjeta", description: "Colócalo como hijo de cualquier contenedor `relative`; hereda su radio." },
    { id: "double", title: "Dos haces", description: "`delay` separa los haces y `reverse` cambia el sentido." },
  ],
  notes: ["Es decorativo: no captura el puntero y se oculta con `prefers-reduced-motion`."],
  api: [
    {
      name: "BorderBeam",
      props: [
        { name: "size", type: "number", default: "80", description: "Largo del haz en px." },
        { name: "duration", type: "number", default: "6", description: "Segundos por vuelta." },
        { name: "delay", type: "number", default: "0", description: "Segundos de adelanto." },
        { name: "colorFrom", type: "string", default: '"var(--primary)"' },
        { name: "colorTo", type: "string", default: '"#ffb199"' },
        { name: "borderWidth", type: "number", default: "1.5" },
        { name: "reverse", type: "boolean", default: "false" },
      ],
    },
  ],
})
