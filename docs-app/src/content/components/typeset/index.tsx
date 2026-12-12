import { defineDoc } from "../types"

export default defineDoc({
  source: ["src/components/caeher/typeset.tsx", "src/styles/theme.css"],
  links: [{ label: "Inspirado en UI Thing", href: "https://uithing.com/goodies/typeset" }],
  imports: ["Typeset"],
  anatomy: `<Typeset dangerouslySetInnerHTML={{ __html: htmlSaneado }} />

// o solo la clase
<article className="typeset">…</article>`,
  examples: [
    { id: "basic", title: "Artículo", description: "Títulos, listas, citas, código y tablas sin clases propias." },
    { id: "rhythm", title: "Ritmo", description: "`size`, `leading` y `flow` ajustan todo el texto a la vez." },
  ],
  notes: ["Solo aporta estilo. Sanea el HTML que venga de personas usuarias antes de mostrarlo.", "Añade `not-typeset` a un elemento para excluirlo, con todo su contenido.", "Para respuestas de un modelo en Markdown usa `AiResponse`."],
  api: [
    {
      name: "Typeset",
      props: [
        { name: "size", type: "string", description: "Variable `--typeset-size`. Por defecto hereda el tamaño." },
        { name: "leading", type: "number", default: "1.7", description: "Variable `--typeset-leading`." },
        { name: "flow", type: "string", default: '"1.1em"', description: "Variable `--typeset-flow`: espacio entre bloques." },
      ],
    },
  ],
})
