import { defineDoc } from "../types"

export default defineDoc({
  source: ["src/components/ai/message.tsx"],
  imports: ["AiActions"],
  anatomy: `<AiActions text={answer} onRate={rate} onRegenerate={regenerate} onShare={share} />`,
  examples: [{ id: "basic", title: "Barra de acciones", description: "«Copiar» aparece si pasas `text` y confirma con un check durante 2 s; «Regenerar» y «Compartir», solo con su callback. La valoración se muestra siempre." }],
  api: [
    {
      name: "AiActions",
      extends: 'React.ComponentProps<"div"> (salvo onCopy)',
      props: [
        { name: "text", type: "string", description: "Texto que copia el botón «Copiar»." },
        { name: "rating / defaultRating", type: '"up" | "down" | null', default: "null" },
        { name: "onRate", type: '(rating: "up" | "down" | null) => void' },
        { name: "onCopy", type: "() => void" },
        { name: "onRegenerate", type: "() => void" },
        { name: "onShare", type: "() => void" },
      ],
    },
  ],
})
