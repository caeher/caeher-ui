import { AiActions, AiConversation, AiMessage, AiPromptInput, AiSuggestions, Avatar, AvatarFallback, Badge } from "@caeher/ui"

export default function ChatBlock() {
  return (
    <section className="overflow-hidden rounded-xl border border-border-card bg-background">
      <header className="flex items-center justify-between border-b border-border-card px-4 py-3 sm:px-6"><div className="flex items-center gap-3"><Avatar className="size-8"><AvatarFallback>AI</AvatarFallback></Avatar><div><p className="text-sm font-medium">Asistente Caeher</p><p className="text-xs text-muted-foreground">Listo para ayudarte</p></div></div><Badge variant="outline">Modelo Pro</Badge></header>
      <div className="h-[560px]"><AiConversation label="Conversación con el asistente" input={<AiPromptInput placeholder="Pregunta lo que quieras…" onSubmit={() => undefined} />}>
        <AiMessage role="user" name="Tú">¿Cómo puedo preparar una buena revisión de diseño para mi equipo?</AiMessage>
        <AiMessage role="assistant" name="Caeher" avatar={<Avatar className="size-7"><AvatarFallback>AI</AvatarFallback></Avatar>} footer={<AiActions text="Una buena revisión de diseño tiene un objetivo claro, contexto suficiente y espacio para comentarios concretos." />}>
          <p>Una revisión útil ayuda al equipo a tomar decisiones. Puedes estructurarla en cuatro pasos:</p>
          <ol className="mt-3 grid list-inside list-decimal gap-2 text-sm"><li><strong>Define el objetivo.</strong> Escribe qué decisión necesitas tomar.</li><li><strong>Comparte el contexto.</strong> Explica el problema y las restricciones.</li><li><strong>Muestra el flujo completo.</strong> Incluye estados vacíos y casos límite.</li><li><strong>Cierra con acuerdos.</strong> Asigna responsables y próximos pasos.</li></ol>
        </AiMessage>
        <AiSuggestions items={["Crear una agenda", "Revisar accesibilidad", "Preparar casos límite"]} />
      </AiConversation></div>
    </section>
  )
}
