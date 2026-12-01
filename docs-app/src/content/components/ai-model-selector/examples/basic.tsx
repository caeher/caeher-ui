import * as React from "react"
import { AiModelSelector } from "@caeher/ui"

const models = [
  { id: "rapido", name: "Rápido", description: "Respuestas inmediatas", badge: "Nuevo" },
  { id: "equilibrado", name: "Equilibrado", description: "Buen balance entre velocidad y calidad" },
  { id: "preciso", name: "Preciso", description: "Razonamiento profundo" },
]

export default function AiModelSelectorBasic() {
  const [model, setModel] = React.useState("equilibrado")
  return (
    <div className="grid justify-items-center gap-2">
      <AiModelSelector models={models} value={model} onChange={setModel} side="bottom" align="center" />
      <span className="font-mono text-xs text-text-dim">value: {model}</span>
    </div>
  )
}
