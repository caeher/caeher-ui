import { defineDoc } from "../types"

export default defineDoc({
  source: ["src/lib/confetti.ts"],
  links: [{ label: "Inspirado en UI Thing", href: "https://uithing.com/goodies/confetti" }, { label: "Magic UI", href: "https://magicui.design/docs/components/confetti" }],
  imports: ["confetti"],
  anatomy: `confetti({ origin: event.currentTarget })`,
  examples: [
    { id: "basic", title: "Desde un botón", description: "`origin` acepta un elemento: el confeti sale de su centro." },
    { id: "sides", title: "Desde los lados", description: "Varias llamadas comparten el mismo lienzo." },
  ],
  notes: ["Es una función, sin dependencias. El lienzo se crea al lanzar y se elimina al terminar.", "Con `prefers-reduced-motion` no hace nada: acompáñalo siempre de un mensaje."],
  api: [
    {
      name: "confetti",
      description: "`confetti(options?)` devuelve una promesa que se cumple cuando cae el último papelito.",
      props: [
        { name: "count", type: "number", default: "90" },
        { name: "angle", type: "number", default: "90", description: "Grados: 90 hacia arriba, 0 a la derecha." },
        { name: "spread", type: "number", default: "70", description: "Apertura del abanico en grados." },
        { name: "velocity", type: "number", default: "26" },
        { name: "gravity", type: "number", default: "0.45" },
        { name: "origin", type: "{ x?: number; y?: number } | Element", default: "{ x: 0.5, y: 0.65 }", description: "Fracciones de la ventana o un elemento." },
        { name: "colors", type: "string[]", description: "Colores CSS; por defecto, los del sistema." },
        { name: "duration", type: "number", default: "3200", description: "Milisegundos." },
      ],
    },
  ],
})
