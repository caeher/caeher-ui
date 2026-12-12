import { defineDoc } from "../types"

export default defineDoc({
  source: ["src/components/caeher/decorations.tsx"],
  links: [{ label: "Inspirado en UI Thing", href: "https://uithing.com/goodies/vwave" }],
  imports: ["Ripple"],
  anatomy: `<Button className="relative">
  Guardar
  <Ripple />
</Button>`,
  examples: [
    { id: "basic", title: "En botones", description: "Escucha a su elemento padre, que debe ser `relative`. También responde al teclado." },
    { id: "surface", title: "En cualquier superficie", description: "`color`, `opacity` y `duration` ajustan la onda." },
  ],
  notes: ["No se muestra con `prefers-reduced-motion`."],
  api: [
    {
      name: "Ripple",
      props: [
        { name: "color", type: "string", default: '"currentColor"' },
        { name: "opacity", type: "number", default: "0.25" },
        { name: "duration", type: "number", default: "600", description: "Milisegundos." },
        { name: "disabled", type: "boolean", default: "false" },
      ],
    },
  ],
})
