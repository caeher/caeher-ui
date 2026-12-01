import { defineDoc } from "../types"

export default defineDoc({
  source: ["src/components/ai/blocks.tsx"],
  imports: ["AiReasoning"],
  anatomy: `<AiReasoning streaming={false} duration={4}>Razonamiento</AiReasoning>`,
  examples: [
    { id: "basic", title: "Terminado", description: "Se muestra plegado con el tiempo que tardó." },
    { id: "streaming", title: "En curso", description: "Mientras `streaming` es `true` muestra «Pensando…» y se mantiene abierto; al terminar se pliega solo." },
  ],
  api: [
    {
      name: "AiReasoning",
      extends: 'React.ComponentProps<"div">',
      props: [
        { name: "streaming", type: "boolean", default: "false" },
        { name: "duration", type: "number", description: "Segundos que tardó el razonamiento." },
        { name: "defaultOpen", type: "boolean" },
      ],
    },
  ],
})
