import { defineDoc } from "../types"

export default defineDoc({
  source: ["src/components/ai/message.tsx"],
  imports: ["AiConversation", "AiMessage", "AiPromptInput", "AiSuggestions", "AiModelSelector", "AiReasoning", "AiTool", "AiSources", "AiActions"],
  anatomy: `
<AiConversation input={<AiPromptInput model={<AiModelSelector />} />}>
  <AiSuggestions />
  <AiMessage role="user" />
  <AiMessage footer={<><AiSources /><AiActions /></>}>
    <AiReasoning />
    <AiTool />
    Respuesta
  </AiMessage>
</AiConversation>`,
  examples: [
    {
      id: "chat",
      title: "Chat completo",
      description: "Combina los componentes de IA. El área de mensajes sigue el final mientras llegan nuevos, salvo que el usuario haya subido.",
    },
  ],
  notes: [
    "Los componentes de IA son solo la capa visual: conecta `onSubmit` a tu backend o SDK (Vercel AI SDK, Anthropic, OpenAI…).",
    "La lista de mensajes tiene `role=\"log\"` y `aria-live=\"polite\"`, así que los lectores de pantalla anuncian las respuestas.",
  ],
  api: [
    {
      name: "AiConversation",
      extends: 'React.ComponentProps<"div">',
      props: [
        { name: "input", type: "React.ReactNode", description: "Zona fija inferior, normalmente `AiPromptInput`." },
        { name: "autoScroll", type: "boolean", default: "true", description: "`false` desactiva el seguimiento automático del final." },
        { name: "label", type: "string", default: '"Conversación"', description: "Nombre accesible del registro de mensajes." },
      ],
    },
  ],
})
