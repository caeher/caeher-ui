import * as React from "react"
import { AiReasoning, Button } from "@caeher/ui"

export default function AiReasoningStreaming() {
  const [streaming, setStreaming] = React.useState(true)
  React.useEffect(() => {
    if (!streaming) return
    const id = setTimeout(() => setStreaming(false), 3000)
    return () => clearTimeout(id)
  }, [streaming])
  return (
    <div className="grid w-full max-w-xl gap-3">
      <AiReasoning streaming={streaming} duration={streaming ? undefined : 3}>
        Comparo las dos opciones y elijo la más simple que cumpla los requisitos.
      </AiReasoning>
      <Button size="sm" variant="outline" className="justify-self-start" onClick={() => setStreaming(true)} disabled={streaming}>
        Volver a pensar
      </Button>
    </div>
  )
}
