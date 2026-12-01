import { defineDoc } from "../types"

export default defineDoc({
  source: ["src/components/caeher/typography.tsx"],
  imports: ["H1", "H2", "H3", "H4", "Lead", "P", "Muted", "Small", "Blockquote", "InlineCode", "List"],
  anatomy: `
<H1 />
<Lead />
<H2 />
<P>
  <InlineCode />
</P>
<Blockquote />
<List>
  <li />
</List>
<Muted />
<Small />`,
  examples: [
    { id: "headings", title: "Encabezados" },
    { id: "text", title: "Texto" },
  ],
  notes: ["Cada componente renderiza la etiqueta semántica que indica su nombre y acepta sus props nativas y `className`."],
  api: [
    { name: "H1 / H2 / H3 / H4", extends: "h1 / h2 / h3 / h4", description: "H1 es fluido (44–76 px); el resto, tamaños fijos del sistema." },
    { name: "Lead", extends: "p", description: "Entradilla grande en color de primer plano." },
    { name: "P", extends: "p", description: "Párrafo; añade margen superior si no es el primero." },
    { name: "Muted / Small", extends: "p / small", description: "Texto secundario y notas." },
    { name: "Blockquote", extends: "blockquote", description: "Cita con borde dorado." },
    { name: "InlineCode", extends: "code" },
    { name: "List", extends: "ul", description: "Lista con viñetas." },
  ],
})
