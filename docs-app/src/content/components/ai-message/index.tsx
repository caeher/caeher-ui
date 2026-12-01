import { defineDoc } from "../types"

export default defineDoc({
  source: ["src/components/ai/message.tsx"],
  imports: ["AiMessage", "useStreamText"],
  anatomy: `
<AiMessage
  role="assistant"
  name="Caeher"
  avatar={<Avatar />}
  attachments={<AiAttachment />}
  footer={<AiActions />}
  thinking={false}
  streaming={false}
  onRetry={retry}
>
  Contenido
</AiMessage>`,
  examples: [
    { id: "roles", title: "Roles", description: "`user` se alinea a la derecha en burbuja; `system` es una nota centrada; `error` ofrece reintentar con `onRetry`." },
    { id: "streaming", title: "Pensando y escribiendo", description: "`thinking` muestra el estado previo; `streaming` añade el cursor. `useStreamText` simula la escritura progresiva." },
  ],
  api: [
    {
      name: "AiMessage",
      extends: 'React.ComponentProps<"div"> (salvo role)',
      props: [
        { name: "role", type: '"user" | "assistant" | "system" | "error"', default: '"assistant"' },
        { name: "name", type: "string", description: "Nombre sobre la respuesta del asistente." },
        { name: "avatar", type: "React.ReactNode" },
        { name: "thinking", type: "boolean | string", description: "Muestra «Pensando…» en lugar del contenido; un `string` cambia la etiqueta." },
        { name: "streaming", type: "boolean", description: "Añade el cursor parpadeante al final." },
        { name: "attachments", type: "React.ReactNode", description: "Adjuntos del mensaje del usuario." },
        { name: "footer", type: "React.ReactNode", description: "Bajo el texto: fuentes, acciones…" },
        { name: "onRetry", type: "() => void", description: "Con `role=\"error\"`, muestra el botón «Reintentar»." },
      ],
    },
    {
      name: "useStreamText",
      description: "`useStreamText(text, { speed?, run?, onDone? })` devuelve el texto revelado carácter a carácter.",
      props: [
        { name: "speed", type: "number", default: "18", description: "Milisegundos por paso." },
        { name: "run", type: "boolean", default: "true" },
        { name: "onDone", type: "() => void" },
      ],
    },
  ],
})
