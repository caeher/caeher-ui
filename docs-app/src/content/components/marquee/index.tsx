import { defineDoc } from "../types"

export default defineDoc({
  source: ["src/components/caeher/motion.tsx"],
  imports: ["Marquee"],
  anatomy: `<Marquee items={["React", "TypeScript"]} speed={30} gap={40} />`,
  examples: [{ id: "basic", title: "Cinta continua", description: "`speed` son los segundos por vuelta; se pausa al pasar el cursor." }],
  notes: ["La copia duplicada para el bucle se oculta a lectores de pantalla."],
  api: [
    {
      name: "Marquee",
      extends: 'React.ComponentProps<"div">',
      props: [
        { name: "items", type: "React.ReactNode[]", required: true },
        { name: "speed", type: "number", default: "30", description: "Segundos por vuelta." },
        { name: "gap", type: "number", default: "40", description: "Separación en px." },
      ],
    },
  ],
})
