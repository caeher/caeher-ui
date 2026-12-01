import * as React from "react"
import { AiMessage, Button, useStreamText } from "@caeher/ui"

const ANSWER = "Caeher UI es un design system construido sobre shadcn/ui, Radix y Tailwind CSS v4."

export default function AiMessageStreaming() {
  const [run, setRun] = React.useState(0)
  const [phase, setPhase] = React.useState<"thinking" | "streaming" | "done">("thinking")

  React.useEffect(() => {
    setPhase("thinking")
    const id = setTimeout(() => setPhase("streaming"), 1200)
    return () => clearTimeout(id)
  }, [run])

  const text = useStreamText(ANSWER, { run: phase === "streaming", onDone: () => setPhase("done") })

  return (
    <div className="grid w-full max-w-xl gap-4">
      <AiMessage thinking={phase === "thinking"} streaming={phase === "streaming"}>
        {phase === "thinking" ? null : text}
      </AiMessage>
      <Button size="sm" variant="outline" className="justify-self-start" onClick={() => setRun((r) => r + 1)}>
        Repetir
      </Button>
    </div>
  )
}
