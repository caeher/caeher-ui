import { AiAttachment, AiMessage } from "@caeher/ui"

export default function AiMessageRoles() {
  return (
    <div className="grid w-full max-w-xl gap-6">
      <AiMessage role="system">La conversación empezó hoy a las 10:24</AiMessage>
      <AiMessage role="user" attachments={<AiAttachment name="brief.pdf" size="240 KB" />}>
        ¿Puedes resumir este documento?
      </AiMessage>
      <AiMessage name="Asistente">El documento propone rediseñar el portafolio con un sistema de componentes propio.</AiMessage>
      <AiMessage role="error" onRetry={() => {}}>
        No se pudo generar la respuesta.
      </AiMessage>
    </div>
  )
}
