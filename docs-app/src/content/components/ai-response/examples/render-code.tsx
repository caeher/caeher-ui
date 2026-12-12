import { AiResponse, Particles, textShape } from "@caeher/ui"

const formula = textShape("E = mc²")

const answer = `La equivalencia entre masa y energía:

\`\`\`particles
E = mc²
\`\`\`

Un lenguaje sin tratamiento propio usa el bloque normal:

\`\`\`sql
SELECT carrera, COUNT(*) FROM estudiantes GROUP BY carrera -- por facultad
\`\`\``

const renderCode = (code: string, language: string) =>
  language === "particles" ? <Particles shape={formula} count={3000} className="h-40" aria-label={code} /> : undefined

export default function AiResponseRenderCode() {
  return (
    <AiResponse className="w-full max-w-xl" renderCode={renderCode}>
      {answer}
    </AiResponse>
  )
}
