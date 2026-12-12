import { AiMessage, AiResponse, AiSources } from "@caeher/ui"

const sources = [
  { title: "Documentación de Caeher UI", url: "https://caeher.github.io/caeher-ui/" },
  { title: "Repositorio en GitHub", url: "https://github.com/caeher/caeher-ui" },
]

const answer = `## Servicio social

Puedes iniciar el trámite cuando tengas el **60 %** de la carrera aprobada [1]. Pasos:

1. Elige un proyecto en el panel.
2. Presenta la solicitud:
   - Carta de la institución
   - Plan de trabajo
3. Espera la resolución de la unidad [2].

| Etapa | Responsable | Días |
| :-- | :-- | --: |
| Revisión | Coordinación | 5 |
| Aprobación | Junta Directiva | 10 |

- [x] Expediente creado
- [ ] Plan de trabajo aprobado

> Los plazos son de ejemplo.

\`\`\`python
# Horas pendientes
pendientes = 500 - sum(horas)
\`\`\``

export default function AiResponseBasic() {
  return (
    <AiMessage name="Asistente" className="w-full max-w-xl" footer={<AiSources sources={sources} />}>
      <AiResponse sources={sources}>{answer}</AiResponse>
    </AiMessage>
  )
}
