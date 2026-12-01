import { AiContext } from "@caeher/ui"

export default function AiContextInline() {
  return (
    <AiContext
      inline
      used={86_400}
      max={200_000}
      className="w-full max-w-xs"
      breakdown={[
        { label: "Instrucciones", value: 4_200 },
        { label: "Archivos", value: 52_000 },
        { label: "Conversación", value: 30_200 },
      ]}
    />
  )
}
