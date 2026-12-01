import { defineDoc } from "../types"

export default defineDoc({
  source: ["src/components/ai/message.tsx"],
  imports: ["AiSuggestions", "type AiSuggestionItem"],
  anatomy: `<AiSuggestions items={["Texto", { label, prompt, icon }]} onSelect={send} scroll={false} />`,
  examples: [
    { id: "basic", title: "Chips de sugerencia", description: "Un objeto permite mostrar un texto corto (`label`) y enviar otro más largo (`prompt`)." },
    { id: "scroll", title: "Una fila con scroll", description: "`scroll` evita el salto de línea en pantallas estrechas." },
  ],
  api: [
    {
      name: "AiSuggestions",
      extends: 'React.ComponentProps<"div"> (salvo onSelect)',
      props: [
        { name: "items", type: "Array<string | { label: string; prompt?: string; icon?: ReactNode }>", required: true },
        { name: "onSelect", type: "(prompt: string) => void" },
        { name: "scroll", type: "boolean", default: "false" },
      ],
    },
  ],
})
