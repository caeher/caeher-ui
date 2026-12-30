import * as React from "react"
import { SquarePenIcon } from "lucide-react"
import { AiActions, AiConversation, AiMessage, AiPromptInput, AiResponse, AiSuggestions, Badge, Button, useStreamText } from "@caeher/ui"

type Message = { id: number; role: "user" | "assistant" | "system"; text: string }

const initial: Message[] = [
  { id: 1, role: "user", text: "¿Cómo puedo preparar una buena revisión de diseño para mi equipo?" },
  {
    id: 2,
    role: "assistant",
    text: "Una revisión útil ayuda al equipo a **tomar decisiones**. Puedes estructurarla en cuatro pasos:\n\n1. **Define el objetivo.** Escribe qué decisión necesitas tomar.\n2. **Comparte el contexto.** Explica el problema y las restricciones.\n3. **Muestra el flujo completo.** Incluye estados vacíos y casos límite.\n4. **Cierra con acuerdos.** Asigna responsables y próximos pasos.",
  },
]

const reply = "Esta es una respuesta de ejemplo. Sustitúyela por el texto que devuelva tu modelo y mantén `streaming` activo mientras llega."

/** Última respuesta: se revela poco a poco y avisa al terminar. */
function StreamingAnswer({ text, onDone }: { text: string; onDone: () => void }) {
  const visible = useStreamText(text, { onDone })
  return <AiMessage name="Caeher" streaming><AiResponse>{visible}</AiResponse></AiMessage>
}

export default function ChatBlock() {
  const [messages, setMessages] = React.useState(initial)
  const [streaming, setStreaming] = React.useState(false)

  function send(text: string) {
    if (streaming) return
    setMessages((current) => [...current, { id: current.length + 1, role: "user", text }])
    setStreaming(true)
  }
  function finish(message: Omit<Message, "id">) {
    setMessages((current) => [...current, { ...message, id: current.length + 1 }])
    setStreaming(false)
  }

  return (
    <section aria-label="Asistente" className="@container flex h-[640px] flex-col overflow-hidden rounded-xl border border-border-card bg-background">
      <header className="flex items-center gap-3 border-b border-border-card px-4 py-3">
        <h2 className="min-w-0 flex-1 truncate text-sm">Revisión de diseño</h2>
        <Badge variant="outline">Modelo Pro</Badge>
        <Button size="icon-sm" variant="ghost" aria-label="Nueva conversación" disabled={streaming} onClick={() => setMessages([])}><SquarePenIcon /></Button>
      </header>
      <AiConversation
        className="flex-1"
        label="Conversación con el asistente"
        input={<AiPromptInput status={streaming ? "streaming" : "idle"} onStop={() => finish({ role: "system", text: "Respuesta detenida" })} onSubmit={send} />}
      >
        {messages.map((message) =>
          message.role !== "assistant" ? (
            <AiMessage key={message.id} role={message.role}>{message.text}</AiMessage>
          ) : (
            <AiMessage key={message.id} name="Caeher" footer={<AiActions text={message.text} />}><AiResponse>{message.text}</AiResponse></AiMessage>
          )
        )}
        {streaming && <StreamingAnswer text={reply} onDone={() => finish({ role: "assistant", text: reply })} />}
        {!streaming && <AiSuggestions items={["Crear una agenda", "Revisar accesibilidad", "Preparar casos límite"]} onSelect={send} />}
      </AiConversation>
    </section>
  )
}
