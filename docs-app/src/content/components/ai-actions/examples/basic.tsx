import { toast } from "sonner"
import { AiActions, AiMessage } from "@caeher/ui"

const ANSWER = "Usa `TextField` cuando necesites etiqueta, ayuda y error en un solo componente."

export default function AiActionsBasic() {
  return (
    <AiMessage
      className="w-full max-w-xl"
      footer={
        <AiActions
          text={ANSWER}
          onRate={(r) => toast(r ? `Valoración: ${r === "up" ? "buena" : "mala"}` : "Valoración quitada")}
          onRegenerate={() => toast("Regenerando…")}
          onShare={() => toast("Enlace copiado")}
        />
      }
    >
      {ANSWER}
    </AiMessage>
  )
}
