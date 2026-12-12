import { defineDoc } from "../types"

export default defineDoc({
  source: ["src/components/caeher/decorations.tsx"],
  links: [{ label: "Inspirado en UI Thing", href: "https://uithing.com/goodies/retro-grid" }, { label: "Magic UI", href: "https://magicui.design/docs/components/retro-grid" }],
  imports: ["RetroGrid"],
  anatomy: `<section className="fx-surface">
  <RetroGrid />
  …
</section>`,
  examples: [{ id: "basic", title: "Portada", description: "La rejilla usa el color del tema y se desvanece hacia el horizonte." }],
  notes: ["Es decorativo. Con `prefers-reduced-motion`, o `speed={0}`, la rejilla queda fija."],
  api: [
    {
      name: "RetroGrid",
      props: [
        { name: "angle", type: "number", default: "65" },
        { name: "cellSize", type: "number", default: "56" },
        { name: "opacity", type: "number", default: "0.35" },
        { name: "color", type: "string", default: '"var(--primary)"' },
        { name: "speed", type: "number", default: "1.5", description: "Segundos por celda." },
      ],
    },
  ],
})
