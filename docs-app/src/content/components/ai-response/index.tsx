import { defineDoc } from "../types"

export default defineDoc({
  source: ["src/components/ai/response.tsx", "src/lib/complete-markdown.ts"],
  links: [{ label: "marked", href: "https://marked.js.org" }],
  imports: ["AiResponse", "AiMessage"],
  anatomy: `<AiMessage streaming={streaming}>
  <AiResponse sources={sources}>{markdown}</AiResponse>
</AiMessage>`,
  examples: [
    { id: "basic", title: "Markdown y citas", description: "Títulos, listas, tareas, tablas y código. Con `sources`, `[1]` se convierte en una cita enlazada." },
    { id: "streaming", title: "Streaming", description: "Las marcas a medias se cierran solas: no aparecen `**` ni enlaces cortados mientras llega el texto." },
    { id: "render-code", title: "Bloques propios", description: "`renderCode` sustituye un lenguaje concreto; con `undefined` se usa `AiCodeBlock`." },
  ],
  notes: [
    "No interpreta HTML: lo muestra como texto. Los enlaces solo admiten `http`, `https`, `mailto`, `tel` y rutas relativas.",
    "Las imágenes se muestran como enlaces. Una instrucción maliciosa podría hacer que el modelo filtre datos en la URL de una imagen; activa `allowImages` solo con contenido de confianza.",
    "Los títulos empiezan en `h3` para no competir con los de la página.",
    "Define `sources` y `renderCode` fuera del render o con `useMemo` / `useCallback` para que solo se actualice el último bloque.",
  ],
  api: [
    {
      name: "AiResponse",
      extends: 'React.ComponentProps<"div">',
      props: [
        { name: "children", type: "string", description: "Markdown (GFM), completo o a medias." },
        { name: "streaming", type: "boolean", description: "Cierra las marcas a medias y muestra el cursor. Dentro de `AiMessage` se hereda." },
        { name: "sources", type: "AiSource[]", description: "Fuentes para las citas `[n]`, en orden." },
        { name: "allowImages", type: "boolean", default: "false", description: "Carga las imágenes en lugar de enlazarlas." },
        { name: "renderCode", type: "(code: string, language: string) => React.ReactNode | undefined", description: "Sustituye un bloque de código." },
      ],
    },
  ],
})
