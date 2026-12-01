import * as React from "react"
import {
  AiActions,
  AiConversation,
  AiMessage,
  AiModelSelector,
  AiPromptInput,
  AiReasoning,
  AiSources,
  AiSuggestions,
  AiTool,
} from "@caeher/ui"

type Message = { id: number; role: "user" | "assistant"; text: string }

export default function AiConversationChat() {
  const [messages, setMessages] = React.useState<Message[]>([])
  const [busy, setBusy] = React.useState(false)

  const send = (text: string) => {
    setMessages((m) => [...m, { id: Date.now(), role: "user", text }])
    setBusy(true)
    setTimeout(() => {
      setMessages((m) => [...m, { id: Date.now(), role: "assistant", text: `Recibido: «${text}».` }])
      setBusy(false)
    }, 1200)
  }

  return (
    <div className="h-[560px] w-full overflow-hidden rounded-lg border border-border-card">
      <AiConversation
        input={
          <AiPromptInput
            status={busy ? "streaming" : "idle"}
            onStop={() => setBusy(false)}
            onSubmit={send}
            model={
              <AiModelSelector
                defaultValue="rapido"
                models={[
                  { id: "rapido", name: "Rápido", badge: "Nuevo" },
                  { id: "preciso", name: "Preciso", description: "Mejor razonamiento" },
                ]}
              />
            }
          />
        }
      >
        <AiMessage
          footer={
            <>
              <AiSources sources={[{ title: "Portafolio de Caeher", url: "https://caeher.com" }]} />
              <AiActions text="Construyo aplicaciones web y herramientas open source." />
            </>
          }
        >
          <AiReasoning duration={3}>Reviso los proyectos destacados del portafolio.</AiReasoning>
          <AiTool name="listar_proyectos" input={{ limite: 3 }} output={["caeher-ui", "react-tiptap-editor"]} />
          <p>Construyo aplicaciones web y herramientas open source. ¿Sobre qué quieres saber más?</p>
        </AiMessage>
        {messages.map((m) => (
          <AiMessage key={m.id} role={m.role}>
            {m.text}
          </AiMessage>
        ))}
        {busy && <AiMessage thinking />}
        {messages.length === 0 && (
          <AiSuggestions items={["Resume el proyecto", "¿Qué stack usas?", "Enséñame un ejemplo"]} onSelect={send} />
        )}
      </AiConversation>
    </div>
  )
}
