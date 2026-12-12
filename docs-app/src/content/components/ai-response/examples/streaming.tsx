import * as React from "react"
import { AiMessage, AiResponse, Button, useStreamText } from "@caeher/ui"

const ANSWER = `La **curva elíptica** \`y² = x³ + ax + b\` se usa en criptografía porque:

- Sus claves son **más cortas** que las de RSA.
- El [logaritmo discreto](https://es.wikipedia.org/wiki/Logaritmo_discreto) es difícil de calcular.

\`\`\`ts
const punto = curva.multiplicar(generador, clavePrivada)
\`\`\`

Por eso aparece en *TLS*, firmas digitales y mensajería cifrada.`

export default function AiResponseStreaming() {
  const [running, setRunning] = React.useState(true)
  const text = useStreamText(ANSWER, { run: running, speed: 40, onDone: () => setRunning(false) })
  return (
    <div className="grid min-h-96 w-full max-w-xl content-start gap-4">
      <AiMessage streaming={running}>
        <AiResponse>{text}</AiResponse>
      </AiMessage>
      <Button size="sm" variant="outline" className="justify-self-start" disabled={running} onClick={() => setRunning(true)}>
        Repetir
      </Button>
    </div>
  )
}
