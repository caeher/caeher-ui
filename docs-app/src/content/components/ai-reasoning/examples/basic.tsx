import { AiReasoning } from "@caeher/ui"

export default function AiReasoningBasic() {
  return (
    <AiReasoning duration={6} className="w-full max-w-xl">
      El usuario pregunta por el stack. Reviso el package.json: React 19, Tailwind v4 y Radix. Resumo en una frase.
    </AiReasoning>
  )
}
