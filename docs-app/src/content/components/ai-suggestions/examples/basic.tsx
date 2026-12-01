import * as React from "react"
import { Code, Lightbulb, PenLine } from "lucide-react"
import { AiSuggestions } from "@caeher/ui"

export default function AiSuggestionsBasic() {
  const [picked, setPicked] = React.useState("")
  return (
    <div className="grid w-full max-w-xl gap-3">
      <AiSuggestions
        onSelect={setPicked}
        items={[
          { label: "Ideas", prompt: "Dame 5 ideas de proyectos open source", icon: <Lightbulb /> },
          { label: "Revisar código", prompt: "Revisa este componente de React", icon: <Code /> },
          { label: "Redactar", prompt: "Redacta la bio de mi portafolio", icon: <PenLine /> },
          "¿Qué es Caeher UI?",
        ]}
      />
      <p className="font-mono text-xs text-text-dim">prompt: {picked || "—"}</p>
    </div>
  )
}
