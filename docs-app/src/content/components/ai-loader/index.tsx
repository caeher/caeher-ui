import { defineDoc } from "../types"

export default defineDoc({
  source: ["src/components/ai/message.tsx"],
  imports: ["AiLoader"],
  anatomy: `<AiLoader variant="shimmer" label="Pensando…" />`,
  examples: [{ id: "basic", title: "Variantes" }],
  notes: ["Las animaciones respetan `prefers-reduced-motion`."],
  api: [
    {
      name: "AiLoader",
      extends: 'React.ComponentProps<"span">',
      props: [
        { name: "variant", type: '"shimmer" | "caret" | "dots" | "ring" | "skeleton"', default: '"shimmer"' },
        { name: "label", type: "string", default: '"Pensando…"', description: "Texto visible (shimmer) o accesible." },
      ],
    },
  ],
})
