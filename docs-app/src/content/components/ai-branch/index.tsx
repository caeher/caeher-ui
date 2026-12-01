import { defineDoc } from "../types"

export default defineDoc({
  source: ["src/components/ai/message.tsx"],
  imports: ["AiBranch"],
  anatomy: `<AiBranch total={3} index={i} onChange={setI} />`,
  examples: [{ id: "basic", title: "Versiones de una respuesta" }],
  api: [
    {
      name: "AiBranch",
      extends: 'React.ComponentProps<"div"> (salvo onChange)',
      props: [
        { name: "total", type: "number", required: true },
        { name: "index / defaultIndex", type: "number", default: "0", description: "Versión visible (base 0)." },
        { name: "onChange", type: "(index: number) => void" },
      ],
    },
  ],
})
