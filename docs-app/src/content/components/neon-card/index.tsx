import { defineDoc } from "../types"

export default defineDoc({
  source: ["src/components/caeher/decorations.tsx"],
  links: [{ label: "Inspirado en UI Thing", href: "https://uithing.com/goodies/neon-gradient-card" }, { label: "Magic UI", href: "https://magicui.design/docs/components/neon-gradient-card" }],
  imports: ["NeonCard"],
  anatomy: `<NeonCard>…</NeonCard>`,
  examples: [{ id: "basic", title: "Borde y resplandor", description: "Por defecto usa los colores del tema; `colors` acepta cualquier par de colores CSS." }],
  notes: ["Resérvala para un solo elemento destacado por pantalla. `className` se aplica a la superficie interior y `style`, al contenedor."],
  api: [
    {
      name: "NeonCard",
      props: [
        { name: "colors", type: "[string, string]", default: '["var(--primary)", "#ffb199"]' },
        { name: "borderSize", type: "number", default: "2" },
        { name: "glow", type: "number", default: "0.35", description: "Intensidad del resplandor, de 0 a 1." },
      ],
    },
  ],
})
