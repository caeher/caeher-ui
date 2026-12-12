import { defineDoc } from "../types"

export default defineDoc({
  source: ["src/components/caeher/decorations.tsx"],
  links: [{ label: "Inspirado en UI Thing", href: "https://uithing.com/goodies/meteors" }, { label: "Magic UI", href: "https://magicui.design/docs/components/meteors" }],
  imports: ["Meteors"],
  anatomy: `<div className="fx-surface">
  <Meteors />
  …
</div>`,
  examples: [{ id: "basic", title: "Fondo de una sección", description: "El contenedor lleva `fx-surface` para que los meteoros queden detrás del contenido." }],
  notes: ["Es decorativo y se oculta con `prefers-reduced-motion`. Las posiciones son estables: no hay diferencias entre servidor y cliente."],
  api: [
    {
      name: "Meteors",
      props: [
        { name: "count", type: "number", default: "20" },
        { name: "angle", type: "number", default: "35", description: "Inclinación en grados; 0 cae en vertical." },
        { name: "duration", type: "[number, number]", default: "[3, 9]", description: "Segundos de caída: mínimo y máximo." },
        { name: "color", type: "string", default: '"var(--primary)"' },
      ],
    },
  ],
})
